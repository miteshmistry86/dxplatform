"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import type { FormState } from "@/lib/form";
import { LEGAL } from "@/lib/legal";
import { PasswordSchema } from "@/lib/password";
import type { SignUpMetadata } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const SignInSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
  next: z.string().optional(),
});

function safeNext(next: string | undefined) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}

/** Reads one text field. Missing fields become "" so validation can name them. */
function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function signIn(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = SignInSchema.safeParse({
    email: field(formData, "email"),
    password: field(formData, "password"),
    next: field(formData, "next") || undefined,
  });
  if (!parsed.success) return { error: "Please enter your email and password." };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (error?.code === "email_not_confirmed") {
    return { error: "Please confirm your email address using the link we sent you, then sign in." };
  }
  if (error) return { error: "Invalid email or password." };

  redirect(safeNext(parsed.data.next));
}

const SignUpSchema = z
  .object({
    account_type: z.enum(["company", "developer"]),
    first_name: z.string().trim().min(1, "First name is required").max(80),
    last_name: z.string().trim().min(1, "Last name is required").max(80),
    company_name: z.string().trim().max(160).optional(),
    email: z.email("Please enter a valid email"),
    password: PasswordSchema,
    confirm_password: z.string().min(1, "Please confirm your password"),
    accept_terms: z.literal("on", "Please accept the Terms of Use and Privacy Policy to continue"),
  })
  .refine((d) => d.password === d.confirm_password, { message: "Passwords do not match" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function signUp(_: FormState, formData: FormData): Promise<FormState> {
  const values = {
    first_name: field(formData, "first_name"),
    last_name: field(formData, "last_name"),
    company_name: field(formData, "company_name"),
    email: field(formData, "email"),
    accept_terms: field(formData, "accept_terms"),
  };
  const fail = (error: string): FormState => ({ error, values });

  const parsed = SignUpSchema.safeParse({
    ...values,
    account_type: field(formData, "account_type"),
    password: field(formData, "password"),
    confirm_password: field(formData, "confirm_password"),
  });
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Invalid input");

  const { email, password, account_type, first_name, last_name, company_name } = parsed.data;
  if (account_type === "company" && !company_name) {
    return fail("Company name is required");
  }

  const metadata: SignUpMetadata = {
    account_type,
    first_name,
    last_name,
    company_name,
    // Record of consent to the Terms of Use and Privacy Policy, kept on the Supabase auth user.
    terms_accepted_at: new Date().toISOString(),
    terms_version: LEGAL.version,
  };
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata,
      emailRedirectTo: `${SITE_URL}/auth/callback`,
    },
  });
  if (error) return fail(error.message);

  // With email confirmation on, Supabase returns a user with no identities for an existing email.
  if (data.user && data.user.identities?.length === 0) {
    return fail("An account with this email already exists. Please sign in instead.");
  }

  if (data.session) redirect("/dashboard");
  return {
    ok: true,
    message: "Check your inbox. We've sent you a link to confirm your email address.",
  };
}

const ResetRequestSchema = z.object({ email: z.email("Please enter a valid email") });

const RESET_SENT: FormState = {
  ok: true,
  message:
    "If an account exists for that email, we've sent a link to reset your password. It expires in one hour. Check your spam folder if it doesn't arrive.",
};

/** Sends a Supabase password reset email. Never reveals whether the email has an account. */
export async function requestPasswordReset(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = ResetRequestSchema.safeParse({ email: field(formData, "email") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input", values: { email: field(formData, "email") } };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${SITE_URL}/auth/callback?next=/reset-password`,
  });
  // Rate limits and unknown emails get the same answer, so the response can't be used to probe accounts.
  if (error) console.error("resetPasswordForEmail failed:", error.code ?? error.message);
  return RESET_SENT;
}

const NewPasswordSchema = z
  .object({
    password: PasswordSchema,
    confirm_password: z.string().min(1, "Please confirm your password"),
  })
  .refine((d) => d.password === d.confirm_password, { message: "Passwords do not match" });

/** Sets a new password for the user signed in via a recovery link, then signs them out everywhere. */
export async function updatePassword(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = NewPasswordSchema.safeParse({
    password: field(formData, "password"),
    confirm_password: field(formData, "confirm_password"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Your reset link has expired. Please request a new one." };
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error?.code === "same_password") {
    return { error: "Your new password must be different from your current one." };
  }
  if (error?.code === "weak_password") {
    return { error: "That password is too weak. Please choose a stronger one." };
  }
  if (error) return { error: "We couldn't update your password. Please request a new reset link and try again." };

  // End every session, including any an attacker might hold, and ask for the new password.
  await supabase.auth.signOut({ scope: "global" });
  redirect("/login?reset=success");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/");
}

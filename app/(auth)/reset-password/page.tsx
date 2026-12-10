import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/ui";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ResetPasswordForm } from "./reset-password-form";

export const metadata: Metadata = { title: "Choose a new password" };

/** Reached from the password reset email via /auth/callback, which signs the user in with a recovery session. */
export default async function ResetPasswordPage() {
  let signedIn = false;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    signedIn = !!user;
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-white">Choose a new password</h1>
      {signedIn ? (
        <>
          <p className="mt-2 text-slate-400">
            Enter a new password for your account. You&apos;ll be signed out of all devices and asked to sign in again.
          </p>
          <div className="mt-8">
            <ResetPasswordForm />
          </div>
        </>
      ) : (
        <div className="mt-6 space-y-6">
          <Notice tone="danger">
            This reset link is invalid or has expired. Links work once, for one hour, in the browser you requested them from.
          </Notice>
          <p className="text-sm text-slate-400">
            <Link href="/forgot-password" className="text-indigo-300 hover:text-white">
              Request a new reset link
            </Link>{" "}
            or{" "}
            <Link href="/login" className="text-indigo-300 hover:text-white">
              go back to sign in
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}

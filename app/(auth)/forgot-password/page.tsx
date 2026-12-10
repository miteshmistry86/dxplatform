import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/ui";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = { title: "Reset your password" };

export default async function ForgotPasswordPage({ searchParams }: PageProps<"/forgot-password">) {
  const { error } = await searchParams;

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-white">Forgot your password?</h1>
      <p className="mt-2 text-slate-400">Enter the email address you registered with and we&apos;ll send you a link to choose a new one.</p>
      {error === "link" && (
        <div className="mt-6">
          <Notice tone="danger">That reset link is invalid or has expired. Please request a new one.</Notice>
        </div>
      )}
      <div className="mt-8">
        <ForgotPasswordForm />
      </div>
      <p className="mt-8 text-sm text-slate-400">
        Remembered it?{" "}
        <Link href="/login" className="text-indigo-300 hover:text-white">
          Back to sign in
        </Link>
        .
      </p>
    </div>
  );
}

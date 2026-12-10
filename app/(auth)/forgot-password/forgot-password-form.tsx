"use client";

import { useActionState } from "react";
import { Button, Field, Input, Notice } from "@/components/ui";
import { initialFormState } from "@/lib/form";
import { requestPasswordReset } from "../actions";
import { submitWithFields } from "../submit-form";

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, initialFormState);

  if (state.ok) return <Notice tone="success">{state.message}</Notice>;

  return (
    <form onSubmit={submitWithFields(action)} className="space-y-5">
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="Email">
        <Input name="email" type="email" required autoComplete="email" defaultValue={state.values?.email} />
      </Field>
      <Button type="submit" disabled={pending} className="w-full py-3">
        {pending ? "Sending…" : "Send reset link"}
      </Button>
    </form>
  );
}

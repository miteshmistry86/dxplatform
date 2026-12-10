"use client";

import { useActionState } from "react";
import { Button, Field, Input, Notice } from "@/components/ui";
import { initialFormState } from "@/lib/form";
import { PASSWORD_HINT } from "@/lib/password";
import { updatePassword } from "../actions";
import { submitWithFields } from "../submit-form";

export function ResetPasswordForm() {
  const [state, action, pending] = useActionState(updatePassword, initialFormState);

  return (
    <form onSubmit={submitWithFields(action)} className="space-y-5">
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="New password" hint={PASSWORD_HINT}>
        <Input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
      </Field>
      <Field label="Confirm new password">
        <Input name="confirm_password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
      </Field>
      <Button type="submit" disabled={pending} className="w-full py-3">
        {pending ? "Saving…" : "Set new password"}
      </Button>
    </form>
  );
}

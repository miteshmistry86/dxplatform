"use client";

import { useActionState } from "react";
import { Button, Field, Input, Notice, Select, Textarea } from "@/components/ui";
import { initialFormState } from "@/lib/form";
import { submitDataRequest } from "./actions";

const REQUEST_TYPES = [
  { value: "access", label: "Access: send me a copy of my data" },
  { value: "correction", label: "Correction: fix inaccurate data" },
  { value: "deletion", label: "Deletion: delete my data and close my account" },
  { value: "restriction_objection", label: "Restriction or objection: limit or stop how my data is used" },
  { value: "other", label: "Something else" },
];

export function DataRequestForm({ defaultType }: { defaultType?: string }) {
  const [state, action, pending] = useActionState(submitDataRequest, initialFormState);

  if (state.ok) return <Notice tone="success">{state.message}</Notice>;

  return (
    <form action={action} className="space-y-5">
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name">
          <Input name="name" required autoComplete="name" />
        </Field>
        <Field label="Email" hint="Use the email address on your account, if you have one.">
          <Input name="email" type="email" required autoComplete="email" />
        </Field>
      </div>
      <Field label="What would you like us to do?">
        <Select
          name="request_type"
          required
          defaultValue={REQUEST_TYPES.some((t) => t.value === defaultType) ? defaultType : ""}
        >
          <option value="" disabled>
            Choose a request type
          </option>
          {REQUEST_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Details" hint="For example, which data is wrong, or anything that helps us find your records.">
        <Textarea name="details" rows={5} maxLength={5000} />
      </Field>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Send request"}
      </Button>
    </form>
  );
}

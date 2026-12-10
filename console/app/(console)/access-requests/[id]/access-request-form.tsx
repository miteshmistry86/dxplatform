"use client";

import { useActionState } from "react";
import { Button, Field, Notice, Select, Textarea } from "@/components/ui";
import { initialFormState } from "@/lib/form";
import { ACCESS_REQUEST_STATUS_LABELS } from "@/lib/utils";
import { saveAccessRequest } from "../../../actions";

export function AccessRequestForm({ request }: { request: { id: string; status: string; ownerNotes: string | null } }) {
  const [state, action, pending] = useActionState(saveAccessRequest, initialFormState);

  return (
    <form action={action} className="space-y-4">
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      {state.ok && <Notice tone="success">{state.message}</Notice>}
      <input type="hidden" name="id" value={request.id} />
      <Field label="Status">
        <Select name="status" defaultValue={request.status}>
          {Object.entries(ACCESS_REQUEST_STATUS_LABELS).map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Internal notes" hint="Calls, demos and decisions. Not shown to the requester.">
        <Textarea name="owner_notes" rows={8} defaultValue={request.ownerNotes ?? ""} />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}

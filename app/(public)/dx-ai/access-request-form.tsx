"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button, Field, Input, Notice, Select, Textarea } from "@/components/ui";
import { initialFormState } from "@/lib/form";
import { submitAccessRequest } from "./actions";
import { INTEREST_OPTIONS, TEAM_SIZE_OPTIONS } from "./options";

export function AccessRequestForm() {
  const [state, action, pending] = useActionState(submitAccessRequest, initialFormState);

  if (state.ok) return <Notice tone="success">{state.message}</Notice>;

  return (
    <form action={action} className="space-y-5">
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <Input name="name" required autoComplete="name" />
        </Field>
        <Field label="Work email">
          <Input name="email" type="email" required autoComplete="email" />
        </Field>
        <Field label="Company">
          <Input name="company" required autoComplete="organization" />
        </Field>
        <Field label="Role">
          <Input name="job_title" autoComplete="organization-title" placeholder="e.g. Salesforce Architect" />
        </Field>
      </div>
      <Field label="Salesforce team size">
        <Select name="team_size" defaultValue="">
          <option value="">Prefer not to say</option>
          {TEAM_SIZE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      </Field>
      <fieldset>
        <legend className="text-sm font-medium text-slate-200">
          What would you like to use DX AI for? <span className="font-normal text-slate-500">(optional)</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((o) => (
            <label
              key={o.value}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-ink-800/80 px-3.5 py-2 text-sm text-slate-300 transition has-[:checked]:border-brand-indigo has-[:checked]:bg-brand-indigo/15 has-[:checked]:text-white"
            >
              <input type="checkbox" name="interests" value={o.value} className="h-4 w-4 accent-indigo-500" />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Message">
        <Textarea name="message" rows={4} placeholder="Tell us about your team, your org and what you'd like to automate." />
      </Field>
      <label className="flex items-start gap-3 text-sm text-slate-300">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-500" />
        <span>
          I&apos;m happy for Developer Exchange to contact me about DX AI, and I have read the{" "}
          <Link href="/privacy" target="_blank" className="text-indigo-300 underline-offset-2 hover:text-white hover:underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Request access"}
      </Button>
    </form>
  );
}

"use server";

import { z } from "zod";
import { getDb, schema } from "@/db";
import type { FormState } from "@/lib/form";

const DataRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.email("Please enter a valid email"),
  request_type: z.enum(schema.dataRequestType.enumValues, "Please choose a request type"),
  details: z.string().trim().max(5000).optional(),
});

const SUCCESS: FormState = {
  ok: true,
  message:
    "Thanks, we've received your request. We'll reply by email, normally within one month, and may first ask you to confirm your identity.",
};

export async function submitDataRequest(_: FormState, formData: FormData): Promise<FormState> {
  // Honeypot field: real users never fill it, so pretend success and drop the submission.
  if (formData.get("website")) return SUCCESS;

  const parsed = DataRequestSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };

  const { name, email, request_type, details } = parsed.data;
  if (request_type === "other" && !details) {
    return { error: "Please tell us what you would like us to do" };
  }

  await getDb()
    .insert(schema.dataRequests)
    .values({ name, email, requestType: request_type, details: details || null });

  return SUCCESS;
}

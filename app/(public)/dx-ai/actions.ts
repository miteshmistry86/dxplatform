"use server";

import { z } from "zod";
import { getDb, schema } from "@/db";
import type { FormState } from "@/lib/form";
import { INTEREST_OPTIONS, TEAM_SIZE_OPTIONS } from "./options";

const INTERESTS = INTEREST_OPTIONS.map((o) => o.value) as [string, ...string[]];
const TEAM_SIZES = TEAM_SIZE_OPTIONS.map((o) => o.value) as [string, ...string[]];

const AccessRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.email("Please enter a valid work email"),
  company: z.string().trim().min(1, "Please enter your company").max(160),
  job_title: z.string().trim().max(120).optional(),
  team_size: z.enum(TEAM_SIZES).optional(),
  interests: z.array(z.enum(INTERESTS)).max(INTERESTS.length),
  message: z.string().trim().max(5000).optional(),
  consent: z.literal("on", "Please confirm you have read the Privacy Policy"),
});

const SUCCESS: FormState = {
  ok: true,
  message: "Thanks, we've received your request for access to DX AI and will be in touch shortly.",
};

export async function submitAccessRequest(_: FormState, formData: FormData): Promise<FormState> {
  // Honeypot field: real users never fill it, so pretend success and drop the submission.
  if (formData.get("website")) return SUCCESS;

  const text = (name: string) => {
    const v = formData.get(name);
    return typeof v === "string" && v.trim() ? v : undefined;
  };
  const parsed = AccessRequestSchema.safeParse({
    name: text("name") ?? "",
    email: text("email") ?? "",
    company: text("company") ?? "",
    job_title: text("job_title"),
    team_size: text("team_size"),
    interests: [...new Set(formData.getAll("interests").filter((v) => typeof v === "string"))],
    message: text("message"),
    consent: text("consent") ?? "",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };

  const d = parsed.data;
  await getDb()
    .insert(schema.accessRequests)
    .values({
      name: d.name,
      email: d.email,
      company: d.company,
      jobTitle: d.job_title ?? null,
      teamSize: d.team_size ?? null,
      interests: d.interests,
      message: d.message ?? null,
      consentAt: new Date(),
    });

  return SUCCESS;
}

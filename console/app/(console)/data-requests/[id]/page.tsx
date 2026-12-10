import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail } from "lucide-react";
import { eq, sql } from "drizzle-orm";
import { getDb, schema } from "@dx/db";
import { Badge, Card, CardTitle, Empty, PageHeader, TextLink, statusTone } from "@/components/ui";
import { requireOwner } from "@/lib/auth";
import {
  DATA_REQUEST_STATUS_LABELS,
  DATA_REQUEST_TYPE_LABELS,
  PERSON_TYPE_LABELS,
  UUID_RE,
  dataRequestDueDate,
  formatDate,
  formatDateTime,
} from "@/lib/utils";
import { DataRequestForm } from "./data-request-form";

export const metadata: Metadata = { title: "Data request" };

const GUIDANCE: Record<string, string> = {
  access: "Send a copy of everything held about them: candidate or company record, profile, skills, certifications, experience, requests, enquiries and screening notes.",
  correction: "Correct the record in Candidates or Companies, then confirm the change to the requester.",
  deletion: "Delete or anonymise their records and Supabase Auth user, unless something must be kept by law (e.g. billing records). Tell them what was kept and why.",
  restriction_objection: "Stop the processing they object to (e.g. set the profile to Inactive so companies no longer see it) and record what was done.",
  other: "Read the details and reply. Ask for clarification if needed.",
};

export default async function DataRequestPage({ params }: PageProps<"/data-requests/[id]">) {
  await requireOwner();
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();

  const db = getDb();
  const request = await db.query.dataRequests.findFirst({ where: eq(schema.dataRequests.id, id) });
  if (!request) notFound();

  // Records that share the requester's email, to help find everything held about them.
  const matches = await db
    .select({ id: schema.people.id, firstName: schema.people.firstName, lastName: schema.people.lastName, type: schema.people.type })
    .from(schema.people)
    .where(sql`lower(${schema.people.email}) = lower(${request.email})`)
    .limit(10);

  const open = request.status === "new" || request.status === "in_progress";
  const due = dataRequestDueDate(request.createdAt);

  return (
    <>
      <PageHeader
        title={`${DATA_REQUEST_TYPE_LABELS[request.requestType]} request`}
        description={`From ${request.name}, received ${formatDateTime(request.createdAt)}`}
        back={{ href: "/data-requests", label: "Data requests" }}
        actions={<Badge tone={statusTone(request.status)}>{DATA_REQUEST_STATUS_LABELS[request.status]}</Badge>}
      />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Card>
            <CardTitle>Request</CardTitle>
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">Name</dt>
                <dd className="font-medium text-slate-900">{request.name}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Email</dt>
                <dd>
                  <a
                    href={`mailto:${request.email}?subject=${encodeURIComponent("Your Developer Exchange data request")}`}
                    className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800"
                  >
                    <Mail size={14} /> {request.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Type</dt>
                <dd className="text-slate-900">{DATA_REQUEST_TYPE_LABELS[request.requestType]}</dd>
              </div>
              <div>
                <dt className="text-slate-500">{open ? "Reply due by" : "Resolved"}</dt>
                <dd className={open && due < new Date() ? "font-medium text-rose-600" : "text-slate-900"}>
                  {open ? formatDate(due) : formatDateTime(request.resolvedAt)}
                </dd>
              </div>
            </dl>
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-sm text-slate-500">Details</p>
              <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {request.details || "No details given."}
              </p>
            </div>
          </Card>
          <Card>
            <CardTitle>Matching records</CardTitle>
            {matches.length === 0 ? (
              <Empty>No candidate or contact record uses this email address.</Empty>
            ) : (
              <ul className="divide-y divide-slate-100 text-sm">
                {matches.map((m) => (
                  <li key={m.id} className="flex items-center justify-between py-2.5">
                    <span className="text-slate-800">
                      {m.firstName} {m.lastName} <span className="text-slate-500">· {PERSON_TYPE_LABELS[m.type]}</span>
                    </span>
                    <TextLink href={`/candidates/${m.id}`}>Open</TextLink>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs text-slate-500">
              Also search for their name and email in Search, and check contact enquiries and the Supabase Auth users list.
            </p>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardTitle>Handle</CardTitle>
            <DataRequestForm request={{ id: request.id, status: request.status, ownerNotes: request.ownerNotes }} />
          </Card>
          <Card className="text-sm text-slate-600">
            <CardTitle>Checklist</CardTitle>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Confirm identity, e.g. by replying to the email on their account, before sharing or deleting anything.</li>
              <li>{GUIDANCE[request.requestType]}</li>
              <li>Reply by {formatDate(due)}. You can extend by up to two months for complex requests if you tell them within the first month.</li>
              <li>Record what you did in the notes, then mark the request Completed (or Rejected, with the reason).</li>
            </ol>
          </Card>
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail } from "lucide-react";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@dx/db";
import { Badge, Card, CardTitle, PageHeader, statusTone } from "@/components/ui";
import { requireOwner } from "@/lib/auth";
import {
  ACCESS_INTEREST_LABELS,
  ACCESS_REQUEST_STATUS_LABELS,
  TEAM_SIZE_LABELS,
  UUID_RE,
  formatDateTime,
} from "@/lib/utils";
import { AccessRequestForm } from "./access-request-form";

export const metadata: Metadata = { title: "DX AI access request" };

export default async function AccessRequestPage({ params }: PageProps<"/access-requests/[id]">) {
  await requireOwner();
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();

  const request = await getDb().query.accessRequests.findFirst({ where: eq(schema.accessRequests.id, id) });
  if (!request) notFound();

  const fields: [string, React.ReactNode][] = [
    ["Name", request.name],
    [
      "Work email",
      <a
        key="email"
        href={`mailto:${request.email}?subject=${encodeURIComponent("Your DX AI access request")}`}
        className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800"
      >
        <Mail size={14} /> {request.email}
      </a>,
    ],
    ["Company", request.company],
    ["Role", request.jobTitle ?? "—"],
    ["Salesforce team size", request.teamSize ? TEAM_SIZE_LABELS[request.teamSize] ?? request.teamSize : "—"],
    ["Consent given", formatDateTime(request.consentAt)],
  ];

  return (
    <>
      <PageHeader
        title={`${request.name} · ${request.company}`}
        description={`Requested access to DX AI on ${formatDateTime(request.createdAt)}`}
        back={{ href: "/access-requests", label: "DX AI access requests" }}
        actions={<Badge tone={statusTone(request.status)}>{ACCESS_REQUEST_STATUS_LABELS[request.status]}</Badge>}
      />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardTitle>Request</CardTitle>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            {fields.map(([label, value]) => (
              <div key={label}>
                <dt className="text-slate-500">{label}</dt>
                <dd className="text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-sm text-slate-500">Interested in</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {request.interests.length ? (
                request.interests.map((i) => (
                  <Badge key={i} tone="brand">
                    {ACCESS_INTEREST_LABELS[i] ?? i}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-slate-400">Not specified</span>
              )}
            </div>
          </div>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-sm text-slate-500">Message</p>
            <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">{request.message || "No message."}</p>
          </div>
        </Card>
        <Card>
          <CardTitle>Handle</CardTitle>
          <AccessRequestForm request={{ id: request.id, status: request.status, ownerNotes: request.ownerNotes }} />
        </Card>
      </div>
    </>
  );
}

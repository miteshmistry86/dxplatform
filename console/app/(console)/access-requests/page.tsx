import type { Metadata } from "next";
import { count, desc, eq } from "drizzle-orm";
import { getDb, schema } from "@dx/db";
import { Badge, DataTable, FilterTabs, PageHeader, TextLink, statusTone } from "@/components/ui";
import { requireOwner } from "@/lib/auth";
import { ACCESS_INTEREST_LABELS, ACCESS_REQUEST_STATUS_LABELS, TEAM_SIZE_LABELS, formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "DX AI access requests" };

const STATUSES = schema.accessRequestStatus.enumValues;

export default async function AccessRequestsPage({ searchParams }: PageProps<"/access-requests">) {
  await requireOwner();
  const { status } = await searchParams;
  const filter = STATUSES.find((s) => s === status);
  const ar = schema.accessRequests;
  const db = getDb();

  const [rows, counts] = await Promise.all([
    db.select().from(ar).where(filter ? eq(ar.status, filter) : undefined).orderBy(desc(ar.createdAt)).limit(300),
    db.select({ status: ar.status, n: count() }).from(ar).groupBy(ar.status),
  ]);
  const countFor = (s: string) => counts.find((c) => c.status === s)?.n ?? 0;

  return (
    <>
      <PageHeader title="DX AI access requests" description="Registrations of interest from the DX AI page on the public site." />
      <FilterTabs
        base="/access-requests"
        current={filter}
        options={[{ label: "All" }, ...STATUSES.map((s) => ({ value: s, label: ACCESS_REQUEST_STATUS_LABELS[s], count: countFor(s) }))]}
      />
      <DataTable headers={["Status", "Requester", "Company", "Team", "Interested in", "Received", ""]} empty={rows.length === 0}>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>
              <Badge tone={statusTone(r.status)}>{ACCESS_REQUEST_STATUS_LABELS[r.status]}</Badge>
            </td>
            <td>
              <p className="font-medium text-slate-900">{r.name}</p>
              <p className="text-xs text-slate-500">{r.jobTitle ? `${r.jobTitle} · ${r.email}` : r.email}</p>
            </td>
            <td className="text-slate-700">{r.company}</td>
            <td className="whitespace-nowrap text-slate-500">{r.teamSize ? TEAM_SIZE_LABELS[r.teamSize] ?? r.teamSize : "—"}</td>
            <td className="text-slate-600">
              {r.interests.length ? r.interests.map((i) => ACCESS_INTEREST_LABELS[i] ?? i).join(", ") : "—"}
            </td>
            <td className="whitespace-nowrap text-slate-500">{formatDateTime(r.createdAt)}</td>
            <td className="text-right">
              <TextLink href={`/access-requests/${r.id}`}>Open</TextLink>
            </td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}

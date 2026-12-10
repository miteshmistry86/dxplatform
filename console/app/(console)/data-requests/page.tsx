import type { Metadata } from "next";
import { count, desc, eq } from "drizzle-orm";
import { getDb, schema } from "@dx/db";
import { Badge, DataTable, FilterTabs, PageHeader, TextLink, statusTone } from "@/components/ui";
import { requireOwner } from "@/lib/auth";
import {
  DATA_REQUEST_STATUS_LABELS,
  DATA_REQUEST_TYPE_LABELS,
  cn,
  dataRequestDueDate,
  formatDate,
  formatDateTime,
} from "@/lib/utils";

export const metadata: Metadata = { title: "Data requests" };

const STATUSES = schema.dataRequestStatus.enumValues;

export default async function DataRequestsPage({ searchParams }: PageProps<"/data-requests">) {
  await requireOwner();
  const { status } = await searchParams;
  const filter = STATUSES.find((s) => s === status);
  const dr = schema.dataRequests;
  const db = getDb();

  const [rows, counts] = await Promise.all([
    db.select().from(dr).where(filter ? eq(dr.status, filter) : undefined).orderBy(desc(dr.createdAt)).limit(300),
    db.select({ status: dr.status, n: count() }).from(dr).groupBy(dr.status),
  ]);
  const countFor = (s: string) => counts.find((c) => c.status === s)?.n ?? 0;
  const now = new Date();

  return (
    <>
      <PageHeader
        title="Data requests"
        description="Privacy requests from the public site's data request form. Reply within one month of receipt."
      />
      <FilterTabs
        base="/data-requests"
        current={filter}
        options={[{ label: "All" }, ...STATUSES.map((s) => ({ value: s, label: DATA_REQUEST_STATUS_LABELS[s], count: countFor(s) }))]}
      />
      <DataTable headers={["Status", "Requester", "Type", "Received", "Reply due", ""]} empty={rows.length === 0}>
        {rows.map((r) => {
          const open = r.status === "new" || r.status === "in_progress";
          const due = dataRequestDueDate(r.createdAt);
          return (
            <tr key={r.id}>
              <td>
                <Badge tone={statusTone(r.status)}>{DATA_REQUEST_STATUS_LABELS[r.status]}</Badge>
              </td>
              <td>
                <p className="font-medium text-slate-900">{r.name}</p>
                <p className="text-xs text-slate-500">{r.email}</p>
              </td>
              <td className="text-slate-700">{DATA_REQUEST_TYPE_LABELS[r.requestType]}</td>
              <td className="whitespace-nowrap text-slate-500">{formatDateTime(r.createdAt)}</td>
              <td className={cn("whitespace-nowrap", open && due < now ? "font-medium text-rose-600" : "text-slate-500")}>
                {open ? formatDate(due) : "—"}
              </td>
              <td className="text-right">
                <TextLink href={`/data-requests/${r.id}`}>Open</TextLink>
              </td>
            </tr>
          );
        })}
      </DataTable>
    </>
  );
}

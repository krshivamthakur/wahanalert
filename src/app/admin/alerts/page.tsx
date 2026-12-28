import { Suspense } from "react";
import Link from "next/link";
import { getPublicAlerts } from "@/features/alerts/queries";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/alerts/StatusBadge";
import { SeverityBadge } from "@/components/alerts/SeverityBadge";

async function AdminAlertsTable() {
  const { alerts } = await getPublicAlerts();

  return (
    <>
      <div className="space-y-3 md:hidden">
        {alerts.map((a) => (
          <Card key={a.id} className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-500">{a.reference_code}</span>
              <span className="text-xs font-semibold uppercase text-slate-600">{a.report_type}</span>
            </div>
            <p className="font-bold text-slate-900">{a.title}</p>
            <div className="flex flex-wrap gap-2">
              <SeverityBadge severity={a.severity} />
              <StatusBadge status={a.status} />
            </div>
            <Link
              href={`/admin/alerts/${a.id}`}
              className="inline-flex min-h-[40px] w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Review Alert
            </Link>
          </Card>
        ))}
      </div>

      <Card className="hidden overflow-x-auto p-0 md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Ref</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Severity</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {alerts.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{a.reference_code}</td>
                <td className="px-4 py-3 font-medium text-slate-900">{a.title}</td>
                <td className="px-4 py-3 capitalize text-slate-600">{a.report_type}</td>
                <td className="px-4 py-3">
                  <SeverityBadge severity={a.severity} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={a.status} />
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/alerts/${a.id}`}
                    className="font-semibold text-red-600 hover:underline"
                  >
                    Review
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

export default function AdminAlertsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Alert Moderation Queue</h1>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading alerts…</div>}>
        <AdminAlertsTable />
      </Suspense>
    </div>
  );
}

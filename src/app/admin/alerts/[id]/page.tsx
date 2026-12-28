import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPublicAlertById } from "@/features/alerts/queries";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/alerts/StatusBadge";
import { SeverityBadge } from "@/components/alerts/SeverityBadge";

async function AdminAlertReview({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { alert } = await getPublicAlertById(id);
  if (!alert) notFound();

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-slate-500">{alert.reference_code}</span>
        <div className="flex gap-2">
          <StatusBadge status={alert.status} />
          <SeverityBadge severity={alert.severity} />
        </div>
      </div>
      <h2 className="text-xl font-bold text-slate-900">{alert.title}</h2>
      <p className="text-sm text-slate-700">{alert.description}</p>
      <p className="text-xs text-slate-500">
        Location: {alert.location} ({alert.latitude}, {alert.longitude})
      </p>
      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <span className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white">
          Verify & Publish
        </span>
        <span className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
          Mark In Progress
        </span>
        <span className="rounded-lg bg-slate-700 px-4 py-2 text-xs font-semibold text-white">
          Mark Resolved
        </span>
        <span className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white">
          Reject Report
        </span>
      </div>
    </Card>
  );
}

export default function AdminAlertDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Moderate Alert</h1>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading…</div>}>
        <AdminAlertReview params={params} />
      </Suspense>
    </div>
  );
}

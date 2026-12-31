import { Suspense } from "react";
import { DEMO_VISITOR_ALERTS } from "@/features/qr/demo-data";
import { Card } from "@/components/ui/Card";

async function AlertThread({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const alert = DEMO_VISITOR_ALERTS.find((a) => a.id === id) ?? DEMO_VISITOR_ALERTS[0];

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase text-red-600">{alert.category} QR</span>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold">{alert.status}</span>
      </div>
      <h2 className="text-xl font-bold text-slate-900">{alert.alertType}</h2>
      <p className="text-sm text-slate-700">{alert.message}</p>
      <p className="text-xs text-slate-500">QR: {alert.qrDisplayName} ({alert.qrToken})</p>
    </Card>
  );
}

export default function DashboardAlertDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Alert Details</h1>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading…</div>}>
        <AlertThread params={params} />
      </Suspense>
    </div>
  );
}

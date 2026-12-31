import { Suspense } from "react";
import Link from "next/link";
import { DEMO_QR_CODES } from "@/features/qr/demo-data";
import { QrPreview } from "@/components/qr/QrPreview";
import { Card } from "@/components/ui/Card";

async function QRDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const qr = DEMO_QR_CODES.find((q) => q.id === id) ?? DEMO_QR_CODES[0];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <QrPreview token={qr.token} displayName={qr.displayName} size={240} />
      <Card className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">{qr.displayName}</h2>
        <p className="text-sm text-slate-600">{qr.subtitle}</p>
        <p className="text-xs text-slate-500">
          Category: <strong>{qr.category}</strong> · Status: <strong>{qr.status}</strong>
        </p>
        <p className="text-xs text-slate-500">
          Total Scans: {qr.scansCount} · Alerts: {qr.alertsCount}
        </p>
        <div className="flex gap-3 pt-2">
          <Link
            href={`/scan/${qr.token}`}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
          >
            Open Public Scan Page
          </Link>
          <Link
            href={`/dashboard/qr-codes/${qr.id}/edit`}
            className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
          >
            Edit QR
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default function QRCodeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">QR Code Details</h1>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading QR…</div>}>
        <QRDetail params={params} />
      </Suspense>
    </div>
  );
}

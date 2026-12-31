import Link from "next/link";
import { DEMO_VISITOR_ALERTS } from "@/features/qr/demo-data";
import { Card } from "@/components/ui/Card";

export default function DashboardAlertsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">QR Alert Inbox</h1>
          <p className="text-sm text-slate-600">Visitor alerts submitted from your Vehicle, Home, and Shop QRs.</p>
        </div>
        <Link href="/dashboard/alerts/history" className="text-sm font-semibold text-red-600 hover:underline">
          Alert History
        </Link>
      </div>
      <div className="space-y-3">
        {DEMO_VISITOR_ALERTS.map((a) => (
          <Link key={a.id} href={`/dashboard/alerts/${a.id}`} className="block">
            <Card className="hover:border-slate-300">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-900">
                  {a.alertType} — {a.qrDisplayName}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {a.status}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">{a.message}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

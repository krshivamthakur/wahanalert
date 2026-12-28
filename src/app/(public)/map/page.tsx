import { Suspense } from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { getPublicAlerts } from "@/features/alerts/queries";
import { LiveAlertMapWrapper } from "@/components/map/LiveAlertMapWrapper";
import { AlertCard } from "@/components/alerts/AlertCard";

async function MapContent() {
  const { alerts, isPreviewData } = await getPublicAlerts();

  return (
    <div className="space-y-6">
      {isPreviewData && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          Preview mode: displaying sample Patna incidents. Configure Supabase in <code>.env.local</code> for live database queries.
        </div>
      )}
      <LiveAlertMapWrapper alerts={alerts} heightClass="h-[360px] sm:h-[540px]" />
      <div className="grid gap-4 md:grid-cols-2">
        {alerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </div>
    </div>
  );
}

export default function LiveMapPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Live Alert Map</h1>
          <p className="mt-1 text-sm text-slate-600">
            Interactive map of verified and active road safety and civic alerts in Patna.
          </p>
        </div>
        <Link
          href="/report-alert"
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
        >
          <PlusCircle className="h-4 w-4" />
          Report Incident
        </Link>
      </div>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading map…</div>}>
        <MapContent />
      </Suspense>
    </div>
  );
}

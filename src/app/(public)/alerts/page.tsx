import { Suspense } from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { getPublicAlerts } from "@/features/alerts/queries";
import { AlertCard } from "@/components/alerts/AlertCard";

async function AlertsList() {
  const { alerts } = await getPublicAlerts();

  if (alerts.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
        No verified public alerts at the moment.
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {alerts.map((alert) => (
        <AlertCard key={alert.id} alert={alert} />
      ))}
    </div>
  );
}

export default function PublicAlertsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Public Alerts</h1>
          <p className="mt-1 text-sm text-slate-600">
            Verified road accidents, hazards, and civic complaints.
          </p>
        </div>
        <Link
          href="/report-alert"
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
        >
          <PlusCircle className="h-4 w-4" />
          Report an Alert
        </Link>
      </div>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading alerts…</div>}>
        <AlertsList />
      </Suspense>
    </div>
  );
}

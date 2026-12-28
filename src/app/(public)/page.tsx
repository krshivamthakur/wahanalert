import { Suspense } from "react";
import Link from "next/link";
import { PlusCircle, MapPin, ShieldCheck, BellRing, ArrowRight } from "lucide-react";
import { getPublicAlerts } from "@/features/alerts/queries";
import { AlertCard } from "@/components/alerts/AlertCard";
import { LiveAlertMapWrapper } from "@/components/map/LiveAlertMapWrapper";
import { StatCard } from "@/components/dashboard/StatCard";

async function HomeLiveSection() {
  const { alerts, isPreviewData } = await getPublicAlerts();
  const activeCount = alerts.filter(
    (a) => a.status === "verified" || a.status === "in_progress"
  ).length;
  const emergencyCount = alerts.filter((a) => a.report_type === "emergency").length;

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Public Alerts" value={alerts.length} subtitle="Patna pilot feed" />
          <StatCard title="Active Incidents" value={activeCount} subtitle="Verified & in progress" />
          <StatCard title="Emergency Alerts" value={emergencyCount} subtitle="High-priority reports" />
          <StatCard title="Pilot City" value="Patna" subtitle="Bihar, India" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Live Patna Alert Map</h2>
            <p className="text-sm text-slate-600">
              {isPreviewData
                ? "Showing sample Patna pilot alerts. Connect Supabase in .env.local for live data."
                : "Verified and active community-reported incidents."}
            </p>
          </div>
          <Link
            href="/map"
            className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
          >
            Open Full Map <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <LiveAlertMapWrapper alerts={alerts} heightClass="h-[300px] sm:h-[400px]" />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Recent Verified Alerts</h2>
          <Link
            href="/alerts"
            className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
          >
            View All Alerts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {alerts.slice(0, 4).map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      </section>
    </>
  );
}

export default function HomePage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
              Patna Road Safety & Civic Pilot
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Report. Alert. Stay Safe.
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              WahanAlert helps citizens report road accidents, waterlogging, potholes,
              wrong parking, and civic hazards—so nearby commuters stay informed through
              moderated, location-aware alerts.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/report-alert"
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-red-700"
              >
                <PlusCircle className="h-4 w-4" />
                Report an Alert
              </Link>
              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <MapPin className="h-4 w-4" />
                Explore Live Map
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 border-t border-slate-100 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <PlusCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <h3 className="font-bold text-slate-900">1. Community Reporting</h3>
                <p className="text-sm text-slate-600">
                  Submit Emergency Alerts or Civic Complaints with GPS or map pin.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <h3 className="font-bold text-slate-900">2. Moderator Verification</h3>
                <p className="text-sm text-slate-600">
                  Reports are reviewed before public publishing to curb misinformation.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BellRing className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              <div>
                <h3 className="font-bold text-slate-900">3. Nearby Notifications</h3>
                <p className="text-sm text-slate-600">
                  Relevant nearby users receive timely updates based on severity radius.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500 sm:px-6">
            Loading live alerts…
          </div>
        }
      >
        <HomeLiveSection />
      </Suspense>
    </div>
  );
}

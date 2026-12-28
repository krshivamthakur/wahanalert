import { Suspense } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { getPublicAlerts } from "@/features/alerts/queries";

async function AdminStats() {
  const { alerts } = await getPublicAlerts();
  const pending = alerts.filter((a) => a.status === "pending").length;
  const verified = alerts.filter((a) => a.status === "verified").length;
  const inProgress = alerts.filter((a) => a.status === "in_progress").length;
  const resolved = alerts.filter((a) => a.status === "resolved").length;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <StatCard title="Total Alerts" value={alerts.length} />
      <StatCard title="Pending Verification" value={pending} />
      <StatCard title="Verified" value={verified} />
      <StatCard title="Active Incidents" value={inProgress} />
      <StatCard title="Resolved" value={resolved} />
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin & Moderation Dashboard</h1>
        <p className="text-sm text-slate-600">
          Review pending reports, manage categories, verify authorities, and monitor audit logs.
        </p>
      </div>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading stats…</div>}>
        <AdminStats />
      </Suspense>
    </div>
  );
}

import Link from "next/link";
import { PlusCircle, Bell, FileText, User } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card } from "@/components/ui/Card";

export default function UserDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">User Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your submitted alerts, nearby incidents, and notification preferences.
          </p>
        </div>
        <Link
          href="/report-alert"
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
        >
          <PlusCircle className="h-4 w-4" />
          Report New Alert
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="My Submitted Alerts" value={0} subtitle="All statuses" />
        <StatCard title="Nearby Active Alerts" value={4} subtitle="Within 5 km (Patna)" />
        <StatCard title="Unread Notifications" value={0} subtitle="In-app feed" />
        <StatCard title="Verification Status" value="Standard" subtitle="Community member" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/my-alerts">
          <Card className="hover:border-slate-300">
            <FileText className="h-5 w-5 text-slate-700" />
            <h2 className="mt-3 font-bold text-slate-900">My Alerts</h2>
            <p className="mt-1 text-xs text-slate-600">
              View pending, verified, or rejected reports you submitted.
            </p>
          </Card>
        </Link>
        <Link href="/notifications">
          <Card className="hover:border-slate-300">
            <Bell className="h-5 w-5 text-slate-700" />
            <h2 className="mt-3 font-bold text-slate-900">Notifications</h2>
            <p className="mt-1 text-xs text-slate-600">
              Nearby verified incidents and status updates on your reports.
            </p>
          </Card>
        </Link>
        <Link href="/profile">
          <Card className="hover:border-slate-300">
            <User className="h-5 w-5 text-slate-700" />
            <h2 className="mt-3 font-bold text-slate-900">Profile & Privacy</h2>
            <p className="mt-1 text-xs text-slate-600">
              Manage notification radius, city, and location consent.
            </p>
          </Card>
        </Link>
      </div>
    </div>
  );
}

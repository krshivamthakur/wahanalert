import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function MyAlertsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Submitted Alerts</h1>
          <p className="text-sm text-slate-600">
            Track moderation status (pending, verified, in progress, resolved, or rejected).
          </p>
        </div>
        <Link
          href="/report-alert"
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          New Report
        </Link>
      </div>
      <Card className="py-10 text-center text-sm text-slate-500">
        Sign in with Supabase Auth to view your personal alert history.
      </Card>
    </div>
  );
}

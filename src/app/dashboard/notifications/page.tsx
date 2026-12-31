import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function DashboardNotificationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Owner Notification Centre</h1>
        <Link href="/dashboard/notifications/settings" className="text-sm font-semibold text-red-600 hover:underline">
          Channel Settings
        </Link>
      </div>
      <Card className="text-sm text-slate-600">
        All QR scan events and visitor alerts appear here along with Push, SMS, Email, and WhatsApp delivery statuses.
      </Card>
    </div>
  );
}

import { Card } from "@/components/ui/Card";

export default function NotificationSettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Notification Channel Preferences</h1>
      <Card className="space-y-3 text-sm">
        <label className="flex items-center justify-between">
          <span>Mobile Push Notifications (FCM)</span>
          <input type="checkbox" defaultChecked className="h-4 w-4 accent-red-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>Email Alerts</span>
          <input type="checkbox" defaultChecked className="h-4 w-4 accent-red-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>SMS Alerts</span>
          <input type="checkbox" className="h-4 w-4 accent-red-600" />
        </label>
        <label className="flex items-center justify-between">
          <span>WhatsApp Business Alerts</span>
          <input type="checkbox" className="h-4 w-4 accent-red-600" />
        </label>
      </Card>
    </div>
  );
}

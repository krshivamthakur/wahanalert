"use client";

import { Bell, Check } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";
import { Card } from "@/components/ui/Card";
import { formatRelativeTime } from "@/lib/utils/format";

export default function NotificationsPage() {
  const { notifications, loading, markAsRead } = useNotifications();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-2">
        <Bell className="h-6 w-6 text-red-600" />
        <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading notifications…</p>
      ) : notifications.length === 0 ? (
        <Card className="py-10 text-center text-sm text-slate-500">
          No notifications yet. You will be notified when verified alerts occur near your configured radius or when your report status changes.
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <Card
              key={n.id}
              className={`flex items-start justify-between gap-4 ${
                n.is_read ? "opacity-75" : "border-red-200 bg-red-50/30"
              }`}
            >
              <div>
                <h2 className="font-bold text-slate-900">{n.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{n.body}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {formatRelativeTime(n.created_at)}
                </p>
              </div>
              {!n.is_read && (
                <button
                  type="button"
                  onClick={() => markAsRead(n.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Check className="h-3.5 w-3.5" />
                  Mark read
                </button>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

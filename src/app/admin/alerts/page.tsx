"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";

interface AdminAlertItem {
  id: string;
  qrToken: string;
  qrDisplayName: string;
  category: string;
  alertType: string;
  message: string;
  status: "NEW" | "ACKNOWLEDGED" | "RESOLVED" | "DISMISSED";
}

export default function AdminAlertsPage() {
  const [alerts, setAlerts] = useState<AdminAlertItem[]>([]);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/admin/alerts");
      if (ignore) return;
      if (res.status === 401 || res.status === 403) {
        setUnauthorized(true);
        return;
      }
      if (res.ok) {
        const j = await res.json();
        setAlerts(j.alerts ?? []);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  async function updateAlert(id: string, status: AdminAlertItem["status"]) {
    const res = await fetch("/api/admin/alerts", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    }
  }

  if (unauthorized) {
    return (
      <Card className="p-6 text-center text-sm">
        <Link href="/admin/login" className="font-bold text-red-600 hover:underline">
          Sign in as Admin to moderate alerts →
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Alert Moderation Queue</h1>
      <div className="space-y-3">
        {alerts.map((a) => (
          <Card key={a.id} className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-900">
                {a.alertType} — {a.qrDisplayName}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold">
                {a.status}
              </span>
            </div>
            <p className="text-sm text-slate-600">{a.message}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => updateAlert(a.id, "ACKNOWLEDGED")}
                className="rounded-lg border border-blue-300 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800"
              >
                Acknowledge
              </button>
              <button
                type="button"
                onClick={() => updateAlert(a.id, "RESOLVED")}
                className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800"
              >
                Resolve
              </button>
              <button
                type="button"
                onClick={() => updateAlert(a.id, "DISMISSED")}
                className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800"
              >
                Dismiss
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

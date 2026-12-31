"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import type { AdminSubscriptionItem } from "@/features/admin/store";

export default function AdminSubscriptionsPage() {
  const [subs, setSubs] = useState<AdminSubscriptionItem[]>([]);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/admin/subscriptions");
      if (ignore) return;
      if (res.status === 401 || res.status === 403) {
        setUnauthorized(true);
        return;
      }
      if (res.ok) {
        const j = await res.json();
        setSubs(j.subscriptions ?? []);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  async function toggleStatus(s: AdminSubscriptionItem) {
    const next = s.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
    const res = await fetch("/api/admin/subscriptions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: s.id, status: next }),
    });
    if (res.ok) {
      setSubs((prev) => prev.map((item) => (item.id === s.id ? { ...item, status: next } : item)));
    }
  }

  if (unauthorized) {
    return (
      <Card className="p-6 text-center text-sm">
        <Link href="/admin/login" className="font-bold text-red-600 hover:underline">
          Sign in as Admin to manage subscriptions →
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Subscriptions &amp; Billing</h1>
      <div className="space-y-3">
        {subs.map((s) => (
          <Card key={s.id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-bold text-slate-900">
                {s.userName} ({s.userEmail})
              </p>
              <p className="text-xs text-slate-600">Plan: {s.planName}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold">
                {s.status}
              </span>
              <button
                type="button"
                onClick={() => toggleStatus(s)}
                className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold hover:bg-slate-50"
              >
                {s.status === "ACTIVE" ? "Pause" : "Activate"}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

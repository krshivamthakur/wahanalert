"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card } from "@/components/ui/Card";

interface OverviewData {
  usersCount: number;
  qrCodesCount: number;
  alertsCount: number;
  subscriptionsCount: number;
  mode: string;
}

export default function AdminHomePage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/admin/overview");
      if (ignore) return;
      if (res.status === 401 || res.status === 403) {
        setUnauthorized(true);
        return;
      }
      if (res.ok) {
        setData(await res.json());
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  if (unauthorized) {
    return (
      <Card className="mx-auto max-w-md space-y-4 p-7 text-center">
        <h1 className="text-xl font-bold text-slate-900">Admin Sign-In Required</h1>
        <p className="text-sm text-slate-600">
          Please sign in with your Administrator account to access the admin backend.
        </p>
        <Link
          href="/admin/login"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-red-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-red-700"
        >
          Go to Admin Login
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Overview</h1>
          <p className="text-xs text-slate-500">
            Backend mode: {data?.mode ?? "loading..."}
          </p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Users" value={data?.usersCount ?? "—"} />
        <StatCard title="QR Codes" value={data?.qrCodesCount ?? "—"} />
        <StatCard title="Visitor Alerts" value={data?.alertsCount ?? "—"} />
        <StatCard title="Subscriptions" value={data?.subscriptionsCount ?? "—"} />
      </div>
    </div>
  );
}

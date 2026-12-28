"use client";

import dynamic from "next/dynamic";
import type { AlertWithCategory } from "@/types/alert";

const LiveAlertMapInner = dynamic(
  () => import("./LiveAlertMap").then((m) => m.LiveAlertMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[480px] w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-sm text-slate-500">
        Loading interactive Patna alert map…
      </div>
    ),
  }
);

export function LiveAlertMapWrapper(props: {
  alerts: AlertWithCategory[];
  centerLat?: number;
  centerLng?: number;
  heightClass?: string;
}) {
  return <LiveAlertMapInner {...props} />;
}

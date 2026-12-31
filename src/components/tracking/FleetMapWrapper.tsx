"use client";

import dynamic from "next/dynamic";
import type { DemoFleetVehicle } from "@/features/qr/demo-data";

const FleetMapInner = dynamic(
  () => import("./FleetMap").then((m) => m.FleetMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-sm text-slate-500 sm:h-[460px]">
        Loading live fleet GPS map…
      </div>
    ),
  }
);

export function FleetMapWrapper(props: {
  vehicles: DemoFleetVehicle[];
  heightClass?: string;
}) {
  return <FleetMapInner {...props} />;
}

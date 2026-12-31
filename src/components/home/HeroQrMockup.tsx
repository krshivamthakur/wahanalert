"use client";

import { useState } from "react";
import Link from "next/link";
import { QrCode, ShieldCheck, Car, Home, Store, ArrowRight } from "lucide-react";

const TABS = [
  {
    id: "vehicle",
    label: "Car / Bike",
    token: "WA-VEH-DEMO01",
    title: "BR-01-AB-1234",
    subtitle: "Scan to alert owner about parking, towing, or emergency",
    icon: Car,
    color: "bg-orange-500",
  },
  {
    id: "home",
    label: "Home Gate",
    token: "WA-HOM-DEMO02",
    title: "Kankarbagh Residence",
    subtitle: "Scan for gate security, unlocked gate, or delivery alert",
    icon: Home,
    color: "bg-blue-600",
  },
  {
    id: "shop",
    label: "Shop / Office",
    token: "WA-SHP-DEMO03",
    title: "Boring Road Office",
    subtitle: "Scan for shutter alert or visitor message",
    icon: Store,
    color: "bg-emerald-600",
  },
];

export function HeroQrMockup() {
  const [activeId, setActiveId] = useState("vehicle");
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const Icon = active.icon;

  return (
    <div className="rounded-xl border border-zinc-200 border-t-4 border-t-orange-500 bg-white p-5 shadow-xl sm:p-6">
      <div className="flex gap-1.5 rounded-md bg-zinc-100 p-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={`flex-1 rounded-md px-3 py-2 text-xs font-bold transition ${
              activeId === tab.id
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-950 p-5 text-white">
        <div className="flex items-center justify-between">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${active.color}`}>
            <Icon className="h-3.5 w-3.5" />
            {active.label} Tag
          </span>
          <span className="font-mono text-[11px] text-slate-400">{active.token}</span>
        </div>

        <div className="my-5 flex items-center gap-4 rounded-xl bg-white p-4 text-slate-900">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border-2 border-slate-900 bg-slate-50">
            <QrCode className="h-14 w-14 text-slate-900" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-600">
              Scan to Contact Owner
            </p>
            <p className="mt-0.5 text-base font-extrabold text-slate-900">{active.title}</p>
            <p className="mt-1 text-xs text-slate-600">{active.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-300">
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Phone number hidden
          </span>
          <Link
            href={`/scan/${active.token}`}
            className="inline-flex items-center gap-1 font-semibold text-white hover:text-red-400"
          >
            Try Live Scan <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

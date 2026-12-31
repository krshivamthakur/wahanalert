"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldAlert, Bell, PhoneCall, ExternalLink, LogOut, PlusCircle } from "lucide-react";
import { useProjectSettings } from "@/hooks/useProjectSettings";

export function BackendHeader() {
  const router = useRouter();
  const project = useProjectSettings();

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950 text-white">
      <div className="flex h-14 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="flex items-center gap-2">
            {project.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.logoUrl}
                alt={project.siteName}
                className="h-8 w-8 rounded-md object-contain"
              />
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-500 text-white">
                <ShieldAlert className="h-4 w-4" />
              </span>
            )}
            <span className="text-base font-extrabold tracking-tight">{project.siteName}</span>
          </Link>
          <span className="hidden rounded bg-zinc-800 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-orange-400 sm:inline-block">
            Owner Console
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/dashboard/qr-codes/create"
            className="inline-flex items-center gap-1.5 rounded-md bg-orange-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-orange-600"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">New QR</span>
          </Link>
          <Link
            href="/dashboard/calls"
            aria-label="Calls"
            className="rounded-md p-2 text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            <PhoneCall className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard/notifications"
            aria-label="Notifications"
            className="rounded-md p-2 text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            <Bell className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="hidden items-center gap-1 rounded-md border border-zinc-700 px-2.5 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 sm:inline-flex"
          >
            Public Site
            <ExternalLink className="h-3 w-3" />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-700 px-2.5 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShieldAlert, MapPin, PlusCircle, Bell, User } from "lucide-react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-white shadow-sm">
            <ShieldAlert className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-slate-900">
              WahanAlert
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Report. Alert. Stay Safe.
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          <Link href="/#products-section" className="hover:text-red-600">
            Products
          </Link>
          <Link href="/society" className="hover:text-red-600">
            Society
          </Link>
          <Link href="/nfc" className="hover:text-red-600">
            NFC Cards
          </Link>
          <Link href="/scan/WA-VEH-DEMO01" className="flex items-center gap-1.5 hover:text-red-600">
            <MapPin className="h-4 w-4" />
            Demo Scan
          </Link>
          <Link href="/dashboard" className="hover:text-red-600">
            Dashboard
          </Link>
          <Link href="/contact" className="hover:text-red-600">
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/dashboard/notifications"
            aria-label="Notifications"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <Bell className="h-5 w-5" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <User className="h-4 w-4" />
            Sign In
          </Link>
          <Link
            href="/dashboard/qr-codes/create"
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-700"
          >
            <PlusCircle className="h-4 w-4" />
            Create QR
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <Bell className="h-5 w-5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            <Link href="/#products-section" onClick={() => setMobileOpen(false)} className="py-1.5">
              Products
            </Link>
            <Link href="/society" onClick={() => setMobileOpen(false)} className="py-1.5">
              Society Bulk Orders
            </Link>
            <Link href="/nfc" onClick={() => setMobileOpen(false)} className="py-1.5">
              NFC Cards
            </Link>
            <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="py-1.5">
              Dashboard
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-1.5">
              Contact
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <Link
                href="/report-alert"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <PlusCircle className="h-4 w-4" />
                Report an Alert
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
              >
                Sign In / Register
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

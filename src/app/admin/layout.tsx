"use client";

import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShieldAlert,
  LayoutDashboard,
  Users,
  QrCode,
  AlertTriangle,
  CreditCard,
  Settings,
  Mail,
  LogOut,
} from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/qr-codes", label: "QR Codes", icon: QrCode },
  { href: "/admin/alerts", label: "Alerts", icon: AlertTriangle },
  { href: "/admin/subscriptions", label: "Subscriptions", icon: CreditCard },
  { href: "/admin/mail", label: "Mail System", icon: Mail },
  { href: "/admin/settings", label: "Project Settings", icon: Settings },
];

function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <aside className="flex w-full flex-col justify-between border-b border-slate-200 bg-slate-900 text-slate-200 md:w-64 md:border-b-0 md:border-r">
        <div>
          <div className="flex h-16 items-center gap-2.5 border-b border-slate-800 px-5">
            <ShieldAlert className="h-5 w-5 text-red-500" />
            <Link href="/" className="font-bold text-white">
              WahanAlert Admin
            </Link>
          </div>
          <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-red-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden space-y-1 border-t border-slate-800 p-3 md:block">
          <Link
            href="/"
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            View Public Frontend →
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Backend Administration Console
          </span>
          <Link
            href="/"
            className="text-xs font-semibold text-orange-600 hover:underline md:hidden"
          >
            Public Site →
          </Link>
        </header>
        <main className="flex-1 p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 p-6 text-sm text-slate-500">Loading admin…</div>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}

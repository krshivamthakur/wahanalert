import type { ReactNode } from "react";
import Link from "next/link";
import { ShieldAlert, LayoutDashboard, AlertTriangle, Users, Tags, Building2, Flag, Settings } from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/alerts", label: "Alert Moderation", icon: AlertTriangle },
  { href: "/admin/users", label: "Users & Roles", icon: Users },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/authorities", label: "Authorities", icon: Building2 },
  { href: "/admin/reports", label: "Abuse Reports", icon: Flag },
  { href: "/admin/settings", label: "Settings & Logs", icon: Settings },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <aside className="w-full border-b border-slate-200 bg-slate-900 text-slate-200 md:w-64 md:border-b-0 md:border-r">
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-800 px-5">
          <ShieldAlert className="h-5 w-5 text-red-500" />
          <Link href="/" className="font-bold text-white">
            WahanAlert Admin
          </Link>
        </div>
        <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="flex-1 p-6 sm:p-8">{children}</main>
    </div>
  );
}

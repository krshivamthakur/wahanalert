"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  QrCode,
  Bell,
  AlertTriangle,
  Truck,
  Users,
  Route,
  MapPin,
  BarChart3,
  Settings,
  LifeBuoy,
  PhoneCall,
  Mail,
} from "lucide-react";

const DASHBOARD_LINKS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/qr-codes", label: "QR Codes", icon: QrCode },
  { href: "/dashboard/alerts", label: "QR Alerts", icon: AlertTriangle },
  { href: "/dashboard/calls", label: "Calls", icon: PhoneCall },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/mail", label: "Mail System", icon: Mail },
  { href: "/dashboard/fleet", label: "Fleets", icon: Truck },
  { href: "/dashboard/fleet/drivers", label: "Drivers", icon: Users },
  { href: "/dashboard/fleet/vehicles", label: "Vehicles", icon: Truck },
  { href: "/dashboard/fleet/trips", label: "Trips", icon: Route },
  { href: "/dashboard/tracking", label: "Live Tracking", icon: MapPin },
  { href: "/dashboard/reports", label: "Reports", icon: BarChart3 },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
  { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full border-b border-slate-200 bg-white md:w-64 md:border-b-0 md:border-r">
      <div className="flex gap-1 overflow-x-auto p-3 md:flex-col">
        {DASHBOARD_LINKS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                active
                  ? "bg-red-50 text-red-700"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

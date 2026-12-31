import Link from "next/link";
import { QrCode, AlertTriangle, Truck, MapPin, PlusCircle } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card } from "@/components/ui/Card";
import { DEMO_QR_CODES, DEMO_VISITOR_ALERTS, DEMO_FLEET_VEHICLES } from "@/features/qr/demo-data";

export default function OwnerDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Owner Dashboard</h1>
          <p className="text-sm text-slate-600">
            Manage Vehicle, Home & Shop QR codes, visitor alerts, and live fleet GPS.
          </p>
        </div>
        <Link
          href="/dashboard/qr-codes/create"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          <PlusCircle className="h-4 w-4" />
          Create QR Code
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active QR Codes" value={DEMO_QR_CODES.length} icon={<QrCode className="h-5 w-5" />} />
        <StatCard title="Visitor Alerts" value={DEMO_VISITOR_ALERTS.length} icon={<AlertTriangle className="h-5 w-5" />} />
        <StatCard title="Active Fleet Vehicles" value={DEMO_FLEET_VEHICLES.length} icon={<Truck className="h-5 w-5" />} />
        <StatCard title="Live GPS Trips" value={DEMO_FLEET_VEHICLES.length} icon={<MapPin className="h-5 w-5" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Recent QR Alerts</h2>
            <Link href="/dashboard/alerts" className="text-xs font-semibold text-red-600 hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-2.5">
            {DEMO_VISITOR_ALERTS.map((a) => (
              <Link
                key={a.id}
                href={`/dashboard/alerts/${a.id}`}
                className="block rounded-lg border border-slate-200 p-3 hover:bg-slate-50"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">{a.alertType}</span>
                  <span>{a.status}</span>
                </div>
                <p className="mt-1 text-sm text-slate-700">{a.message}</p>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Active Fleet Vehicles</h2>
            <Link href="/dashboard/tracking" className="text-xs font-semibold text-red-600 hover:underline">
              Live map
            </Link>
          </div>
          <div className="space-y-2.5">
            {DEMO_FLEET_VEHICLES.map((v) => (
              <Link
                key={v.id}
                href={`/dashboard/tracking/${v.tripId}`}
                className="block rounded-lg border border-slate-200 p-3 hover:bg-slate-50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{v.registrationNumber}</span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                    {v.speedKmh} km/h
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {v.makeModel} · Driver: {v.driverName}
                </p>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

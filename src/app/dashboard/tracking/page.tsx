import Link from "next/link";
import { DEMO_FLEET_VEHICLES } from "@/features/qr/demo-data";
import { FleetMapWrapper } from "@/components/tracking/FleetMapWrapper";
import { Card } from "@/components/ui/Card";

export default function LiveTrackingPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Live Fleet GPS Map</h1>
          <p className="text-sm text-slate-600">
            Real-time vehicle positions, speed, and route trails from the Android driver app.
          </p>
        </div>
        <Link href="/dashboard/tracking/history" className="text-sm font-semibold text-red-600 hover:underline">
          Route History
        </Link>
      </div>

      <FleetMapWrapper vehicles={DEMO_FLEET_VEHICLES} heightClass="h-[340px] sm:h-[460px]" />

      <div className="grid gap-4 sm:grid-cols-2">
        {DEMO_FLEET_VEHICLES.map((v) => (
          <Link key={v.id} href={`/dashboard/tracking/${v.tripId}`}>
            <Card className="hover:border-slate-300">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{v.registrationNumber}</span>
                <span className="text-xs font-semibold text-emerald-700">{v.speedKmh} km/h</span>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Driver: {v.driverName} · Last GPS: {v.lastUpdatedAt}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

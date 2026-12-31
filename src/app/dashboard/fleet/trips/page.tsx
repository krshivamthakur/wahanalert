import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { DEMO_FLEET_VEHICLES } from "@/features/qr/demo-data";

export default function TripsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Trip Management</h1>
      <div className="space-y-3">
        {DEMO_FLEET_VEHICLES.map((v) => (
          <Link key={v.tripId} href={`/dashboard/tracking/${v.tripId}`} className="block">
            <Card className="flex items-center justify-between hover:border-slate-300">
              <div>
                <p className="font-bold text-slate-900">
                  {v.registrationNumber} · {v.driverName}
                </p>
                <p className="text-xs text-slate-600">Trip ID: {v.tripId}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                {v.tripStatus}
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

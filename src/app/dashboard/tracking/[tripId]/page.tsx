import { Suspense } from "react";
import { DEMO_FLEET_VEHICLES } from "@/features/qr/demo-data";
import { FleetMapWrapper } from "@/components/tracking/FleetMapWrapper";
import { Card } from "@/components/ui/Card";

async function TripTrackingDetail({ params }: { params: Promise<{ tripId: string }> }) {
  const { tripId } = await params;
  const v = DEMO_FLEET_VEHICLES.find((item) => item.tripId === tripId) ?? DEMO_FLEET_VEHICLES[0];

  return (
    <div className="space-y-5">
      <Card className="space-y-1">
        <h2 className="text-xl font-bold text-slate-900">
          {v.registrationNumber} — {v.makeModel}
        </h2>
        <p className="text-sm text-slate-600">
          Driver: {v.driverName} · Status: <strong>{v.tripStatus}</strong> · Speed: {v.speedKmh} km/h
        </p>
        <p className="text-xs text-slate-500">Last GPS timestamp: {v.lastUpdatedAt}</p>
      </Card>
      <FleetMapWrapper vehicles={[v]} heightClass="h-[340px] sm:h-[440px]" />
    </div>
  );
}

export default function TripDetailPage({ params }: { params: Promise<{ tripId: string }> }) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Trip Route & GPS</h1>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading trip…</div>}>
        <TripTrackingDetail params={params} />
      </Suspense>
    </div>
  );
}

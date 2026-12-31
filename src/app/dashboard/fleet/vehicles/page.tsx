import { Card } from "@/components/ui/Card";
import { DEMO_FLEET_VEHICLES } from "@/features/qr/demo-data";

export default function VehiclesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Vehicles</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {DEMO_FLEET_VEHICLES.map((v) => (
          <Card key={v.id} className="space-y-1">
            <h2 className="font-bold text-slate-900">{v.registrationNumber}</h2>
            <p className="text-xs text-slate-600">{v.makeModel}</p>
            <p className="text-xs text-slate-500">Driver: {v.driverName}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

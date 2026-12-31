import { Card } from "@/components/ui/Card";

export default function FleetDetailPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Fleet Details</h1>
      <Card className="text-sm text-slate-600">Vehicles, drivers, and active trips assigned to this fleet.</Card>
    </div>
  );
}

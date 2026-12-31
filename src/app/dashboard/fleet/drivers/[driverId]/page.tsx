import { Card } from "@/components/ui/Card";

export default function DriverDetailPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Driver Profile</h1>
      <Card className="text-sm text-slate-600">Driver license, PIN reset, and trip assignment history.</Card>
    </div>
  );
}

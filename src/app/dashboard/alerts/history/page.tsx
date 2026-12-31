import { Card } from "@/components/ui/Card";

export default function AlertHistoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Alert & Scan History</h1>
      <Card className="text-sm text-slate-600">
        Paginated archive of past QR scans, resolved alerts, and notification delivery logs.
      </Card>
    </div>
  );
}

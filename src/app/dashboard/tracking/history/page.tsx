import { Card } from "@/components/ui/Card";

export default function TrackingHistoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Trip Route History</h1>
      <Card className="text-sm text-slate-600">
        Select any completed trip to replay its recorded GPS breadcrumbs and timestamps.
      </Card>
    </div>
  );
}

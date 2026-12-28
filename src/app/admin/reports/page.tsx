import { Card } from "@/components/ui/Card";

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Abuse & Misinformation Reports</h1>
      <Card className="text-sm text-slate-600">
        Review community-flagged alerts for spam, misinformation, or sensitive media exposure.
      </Card>
    </div>
  );
}

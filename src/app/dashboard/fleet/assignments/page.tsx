import { Card } from "@/components/ui/Card";

export default function AssignmentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Vehicle Assignments</h1>
      <Card className="text-sm text-slate-600">
        Assign drivers to vehicles while preserving full historical assignment records.
      </Card>
    </div>
  );
}

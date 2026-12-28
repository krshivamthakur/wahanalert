import { Card } from "@/components/ui/Card";

export default function AdminAuthoritiesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Authority Management</h1>
      <Card className="space-y-2 text-sm text-slate-600">
        <p>
          Verify civic and traffic organizations (e.g., Patna Traffic Police, Patna Municipal Corporation) and assign eligible incidents.
        </p>
        <p className="text-xs text-slate-500">
          Authority accounts are restricted by RLS to incidents explicitly assigned to their verified organization.
        </p>
      </Card>
    </div>
  );
}

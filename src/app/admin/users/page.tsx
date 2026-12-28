import { Card } from "@/components/ui/Card";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">User & Role Management</h1>
      <Card className="text-sm text-slate-600">
        Manage user, moderator, authority, and admin accounts. Role changes are enforced server-side and recorded in <code>audit_logs</code>.
      </Card>
    </div>
  );
}

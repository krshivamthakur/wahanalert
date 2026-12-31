import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function DashboardSettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Account Settings</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/dashboard/settings/profile"><Card className="hover:border-slate-300"><h2 className="font-bold">Owner Profile</h2></Card></Link>
        <Link href="/dashboard/settings/security"><Card className="hover:border-slate-300"><h2 className="font-bold">Security & Password</h2></Card></Link>
        <Link href="/dashboard/settings/billing"><Card className="hover:border-slate-300"><h2 className="font-bold">Billing & Plan</h2></Card></Link>
      </div>
    </div>
  );
}

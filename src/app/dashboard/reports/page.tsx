import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function ReportsOverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Reports & Analytics</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/dashboard/reports/trips"><Card className="hover:border-slate-300"><h2 className="font-bold">Trip Reports</h2></Card></Link>
        <Link href="/dashboard/reports/vehicles"><Card className="hover:border-slate-300"><h2 className="font-bold">Vehicle Reports</h2></Card></Link>
        <Link href="/dashboard/reports/drivers"><Card className="hover:border-slate-300"><h2 className="font-bold">Driver Reports</h2></Card></Link>
      </div>
    </div>
  );
}

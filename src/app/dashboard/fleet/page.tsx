import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function FleetPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fleet Management</h1>
          <p className="text-sm text-slate-600">Organize fleets, drivers, vehicles, assignments, and trips.</p>
        </div>
        <Link
          href="/dashboard/fleet/create"
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          Create Fleet
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/dashboard/fleet/drivers"><Card className="hover:border-slate-300"><h2 className="font-bold">Drivers</h2><p className="mt-1 text-xs text-slate-600">Register drivers & app PINs</p></Card></Link>
        <Link href="/dashboard/fleet/vehicles"><Card className="hover:border-slate-300"><h2 className="font-bold">Vehicles</h2><p className="mt-1 text-xs text-slate-600">Manage registered vehicles</p></Card></Link>
        <Link href="/dashboard/fleet/assignments"><Card className="hover:border-slate-300"><h2 className="font-bold">Assignments</h2><p className="mt-1 text-xs text-slate-600">Driver-to-vehicle history</p></Card></Link>
        <Link href="/dashboard/fleet/trips"><Card className="hover:border-slate-300"><h2 className="font-bold">Trips</h2><p className="mt-1 text-xs text-slate-600">PLANNED → ACTIVE → COMPLETED</p></Card></Link>
      </div>
    </div>
  );
}

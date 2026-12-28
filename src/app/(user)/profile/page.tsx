import { Card } from "@/components/ui/Card";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Profile & Privacy Settings</h1>
      <Card className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Default City</label>
          <input
            type="text"
            defaultValue="Patna"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Nearby Alert Radius (km)
          </label>
          <select
            defaultValue="5"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="1">1 km (Low & above)</option>
            <option value="3">3 km (Medium & above)</option>
            <option value="5">5 km (High & above)</option>
            <option value="10">10 km (Critical)</option>
          </select>
        </div>
        <p className="text-xs text-slate-500">
          Your phone number and email are never exposed publicly on alert pages.
        </p>
      </Card>
    </div>
  );
}

import { Card } from "@/components/ui/Card";
import { SEVERITY_CONFIG } from "@/lib/constants/alerts";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Platform Settings & Audit Logs</h1>
      <Card className="space-y-3">
        <h2 className="font-bold text-slate-900">Configurable Notification Radii</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(SEVERITY_CONFIG).map(([sev, cfg]) => (
            <div key={sev} className="rounded-lg border border-slate-200 p-3 text-sm">
              <span className="font-semibold capitalize text-slate-800">{cfg.label}</span>
              <p className="text-xs text-slate-500">Initial radius: {cfg.radiusKm} km</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

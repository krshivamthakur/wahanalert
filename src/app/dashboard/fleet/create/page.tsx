import { Card } from "@/components/ui/Card";

export default function CreateFleetPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Create Fleet</h1>
      <Card className="space-y-4">
        <input type="text" placeholder="Fleet Name (e.g., Patna City Delivery)" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <textarea rows={3} placeholder="Description" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <button type="button" className="min-h-[44px] w-full rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white">
          Save Fleet
        </button>
      </Card>
    </div>
  );
}

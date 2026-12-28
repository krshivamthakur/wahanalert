import { Card } from "@/components/ui/Card";
import { EMERGENCY_NUMBERS } from "@/lib/constants/emergency";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">About WahanAlert</h1>
      <p className="text-base text-slate-600">
        WahanAlert is a community-powered road safety and civic incident reporting
        platform starting its initial pilot in Patna, Bihar. Our goal is to make
        reporting road hazards fast, structured, and verifiable so commuters and
        civic bodies stay informed.
      </p>

      <Card className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Important Safety Principle</h2>
        <p className="text-sm text-slate-700">
          Submitting an alert on WahanAlert does <strong>not</strong> automatically
          dispatch police, ambulances, or fire services. Community verification is
          distinct from official emergency response. Always contact official
          emergency helplines first when immediate help is required:
        </p>
        <ul className="grid gap-2 pt-2 sm:grid-cols-2">
          {EMERGENCY_NUMBERS.map((e) => (
            <li
              key={e.number}
              className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              <span className="font-medium text-slate-800">{e.label}</span>
              <span className="font-bold text-red-600">{e.number}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

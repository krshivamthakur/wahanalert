import { Card } from "@/components/ui/Card";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          WahanAlert provides QR-based owner alerting and fleet GPS tracking tools. It is not a substitute for official emergency services (112, 100, 108, 101).
        </p>
        <p>
          Spam, false alerts, and unauthorized tracking are strictly prohibited and subject to account suspension.
        </p>
      </Card>
    </div>
  );
}

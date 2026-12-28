import { ReportAlertForm } from "@/components/forms/ReportAlertForm";

export default function ReportAlertPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Report an Alert</h1>
        <p className="mt-1 text-sm text-slate-600">
          Submit a road safety emergency or civic complaint for moderator review.
        </p>
      </div>
      <ReportAlertForm />
    </div>
  );
}

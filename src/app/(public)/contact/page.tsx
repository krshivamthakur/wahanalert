import { Card } from "@/components/ui/Card";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Contact & Help</h1>
      <p className="text-sm text-slate-600">
        Questions about WahanAlert, authority onboarding in Patna, or reporting
        misleading content? Reach out to our moderation and pilot coordination team.
      </p>
      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          <strong>Pilot Region:</strong> Patna, Bihar, India
        </p>
        <p>
          <strong>Support Email:</strong> support@wahanalert.in
        </p>
        <p>
          <strong>Authority Onboarding:</strong> authorities@wahanalert.in
        </p>
      </Card>
    </div>
  );
}

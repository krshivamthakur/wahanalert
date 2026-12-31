import { Card } from "@/components/ui/Card";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          WahanAlert never exposes an owner&apos;s private phone number or home address on public QR scan pages by default.
        </p>
        <p>
          Scanning a QR code does not collect precise GPS coordinates unless the visitor explicitly grants browser geolocation permission.
        </p>
        <p>
          Fleet GPS data is collected solely for authorized trips with transparent driver foreground tracking notices.
        </p>
      </Card>
    </div>
  );
}

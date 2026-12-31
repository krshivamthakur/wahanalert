import { Card } from "@/components/ui/Card";

export default function FeaturesPage() {
  const features = [
    {
      title: "Vehicle QR Alerts",
      desc: "Traffic Blockage, Towing Warning, Contact Owner, and Send Message — zero app install for scanners.",
    },
    {
      title: "Home & Shop QR Alerts",
      desc: "Gate Security Alert, Gate Opened / Unlocked, Contact Owner, and Visitor Messages with privacy protection.",
    },
    {
      title: "Multi-Channel Notifications",
      desc: "In-app inbox plus Push, SMS, Email, and WhatsApp notification adapters with delivery status tracking.",
    },
    {
      title: "Fleet, Driver & Vehicle Management",
      desc: "Organize fleets, register drivers with secure PINs, and maintain vehicle assignment history.",
    },
    {
      title: "Trip Lifecycle & Live GPS Map",
      desc: "PLANNED → ACTIVE → COMPLETED trips with live GPS coordinates, freshness indicators, and route replay.",
    },
    {
      title: "Security & Audit Logs",
      desc: "Unpredictable QR tokens, owner-scoped APIs, and audit logs for security-sensitive actions.",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Platform Features</h1>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Card key={f.title} className="space-y-2">
            <h2 className="font-bold text-slate-900">{f.title}</h2>
            <p className="text-sm text-slate-600">{f.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

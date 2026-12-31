import { Card } from "@/components/ui/Card";

export default function PricingPage() {
  const plans = [
    { name: "Personal QR", price: "Free", features: ["Up to 2 QR codes", "In-app & Email alerts", "Scan history"] },
    { name: "Pro Owner", price: "₹199/mo", features: ["Up to 15 QR codes", "SMS & WhatsApp alerts", "Priority support"] },
    { name: "Fleet & Business", price: "₹999/mo", features: ["Unlimited QR & Vehicles", "Live GPS & Trip routes", "Driver Android app access"] },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Simple Pricing</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <Card key={p.name} className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">{p.name}</h2>
            <p className="text-3xl font-extrabold text-red-600">{p.price}</p>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {p.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

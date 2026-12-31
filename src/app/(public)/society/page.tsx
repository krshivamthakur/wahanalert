import Link from "next/link";
import { Building2, Check, ShieldCheck, Users, Car, ArrowRight, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";

const TIERS = [
  {
    name: "Starter",
    units: "50 – 149 Units",
    discount: "15% Off Retail",
    features: [
      "Mix & match Car + Bike QR tags",
      "Society name printed on each tag",
      "Single bulk shipment in 5–7 working days",
      "Email & in-app owner notifications",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    units: "150 – 499 Units",
    discount: "Up to 30% Off · Popular",
    features: [
      "Custom society logo & color branding",
      "Car, Bike & Home Gate QR mix",
      "Resident & security guard scan logs",
      "Priority onboarding support",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    units: "500+ Units",
    discount: "Up to 40% Off",
    features: [
      "Dedicated account manager",
      "On-site resident distribution support",
      "Fleet & shuttle GPS tracking option",
      "Custom API & webhook integration",
    ],
    highlight: false,
  },
];

export default function SocietyPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-zinc-950 py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.2),transparent_45%)]" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-orange-500/40 bg-orange-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            <Building2 className="h-3.5 w-3.5 text-orange-400" />
            Society &amp; Bulk Orders
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Smart Vehicle Safety Tags for Housing Societies &amp; RWAs
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300 sm:text-lg">
            Protect every resident&apos;s car and bike with custom-branded, weatherproof QR tags.
            Resolve wrong parking and gate emergencies in seconds—without exposing personal phone
            numbers.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-orange-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-orange-600"
            >
              Request Society Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/scan/WA-VEH-DEMO01"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-600 bg-zinc-900 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:border-orange-500 hover:bg-zinc-800"
            >
              Try Demo Scan
            </Link>
          </div>
          <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <Clock className="h-3.5 w-3.5 text-orange-400" /> Typical bulk delivery within 5–7 working days
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="space-y-2 rounded-2xl">
            <Car className="h-6 w-6 text-red-600" />
            <h2 className="font-bold text-slate-900">Instant Parking Resolution</h2>
            <p className="text-sm text-slate-600">
              Guards scan a parked car&apos;s QR tag to send a Traffic Blockage or Towing alert in seconds.
            </p>
          </Card>
          <Card className="space-y-2 rounded-2xl">
            <ShieldCheck className="h-6 w-6 text-emerald-600" />
            <h2 className="font-bold text-slate-900">100% Resident Privacy</h2>
            <p className="text-sm text-slate-600">
              No printed phone numbers on windshields—protecting women and families from misuse.
            </p>
          </Card>
          <Card className="space-y-2 rounded-2xl">
            <Users className="h-6 w-6 text-blue-600" />
            <h2 className="font-bold text-slate-900">Zero App for Guards</h2>
            <p className="text-sm text-slate-600">
              Works on any smartphone camera or browser with zero training required.
            </p>
          </Card>
        </div>

        <h2 className="mt-16 text-center text-3xl font-extrabold text-slate-900">
          Society Bulk Pricing Tiers
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TIERS.map((tier) => (
            <Card
              key={tier.name}
              className={`flex flex-col justify-between rounded-2xl p-6 ${
                tier.highlight ? "border-2 border-red-600 ring-4 ring-red-50" : ""
              }`}
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                  {tier.discount}
                </span>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{tier.name}</h3>
                <p className="mt-1 text-2xl font-extrabold text-slate-900">{tier.units}</p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contact"
                className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold ${
                  tier.highlight
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-slate-950 text-white hover:bg-slate-800"
                }`}
              >
                Request {tier.name} Quote
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

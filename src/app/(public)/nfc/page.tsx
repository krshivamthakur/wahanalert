import Link from "next/link";
import { Wifi, QrCode, Smartphone, ShieldCheck, Check, ArrowRight, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/Card";

const NFC_PLANS = [
  {
    name: "Professional Card",
    price: "₹1,000",
    subtitle: "For individuals, founders & consultants",
    features: [
      "Custom design with your logo & brand colors",
      "Design proof sent on WhatsApp before print",
      "Premium PVC NFC card + QR code backup",
      "3 years of digital profile hosting included",
      "Free delivery across India",
    ],
    highlight: false,
  },
  {
    name: "Business Card Pack",
    price: "₹2,000",
    subtitle: "Most popular · For teams & businesses",
    features: [
      "Everything in Professional Card",
      "Multi-card packs (2 cards ₹4,000 · 5 cards ₹10,000)",
      "Smart analytics (profile views & link clicks)",
      "Edit contact, socials & links anytime",
      "Zero monthly or yearly subscription fees",
    ],
    highlight: true,
  },
];

export default function NfcPage() {
  return (
    <div>
      {/* Dark Automotive Hero */}
      <section className="relative overflow-hidden bg-zinc-950 py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.22),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-orange-500/40 bg-orange-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
              Tap Once. Be Remembered.
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Smart NFC Digital Business Cards with QR Backup
            </h1>
            <p className="text-base text-zinc-300 sm:text-lg">
              Replace paper visiting cards forever. Tap your NFC card on any iPhone or Android to
              instantly share your profile, website, WhatsApp, and contact details—zero app required.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#nfc-pricing"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-orange-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-orange-600"
              >
                View NFC Pricing
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-600 bg-zinc-900 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:border-orange-500 hover:bg-zinc-800"
              >
                Request Custom Design
              </Link>
            </div>
          </div>

          {/* Card Mockup */}
          <div className="rounded-xl border border-zinc-700 border-t-4 border-t-orange-500 bg-gradient-to-br from-zinc-900 via-zinc-800 to-orange-950 p-7 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-lg font-extrabold tracking-tight">WahanAlert NFC</span>
              <Wifi className="h-6 w-6 rotate-90 text-orange-400" />
            </div>
            <div className="my-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Custom PVC Card</p>
                <p className="mt-1 text-xl font-bold">Tap or Scan</p>
                <p className="mt-1 text-xs text-slate-300">WhatsApp proof before printing</p>
              </div>
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-white p-2 text-slate-900">
                <QrCode className="h-14 w-14" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300">
              <span>iOS &amp; Android Ready</span>
              <span>3 Years Hosting Included</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="space-y-2 rounded-2xl">
            <Smartphone className="h-6 w-6 text-red-600" />
            <h2 className="font-bold text-slate-900">No App Needed</h2>
            <p className="text-sm text-slate-600">
              Works instantly on NFC-enabled iPhones and Androids, plus a printed QR backup for older phones.
            </p>
          </Card>
          <Card className="space-y-2 rounded-2xl">
            <BarChart3 className="h-6 w-6 text-emerald-600" />
            <h2 className="font-bold text-slate-900">Smart Analytics</h2>
            <p className="text-sm text-slate-600">
              Track profile views, link clicks, and engagements, and update your details anytime.
            </p>
          </Card>
          <Card className="space-y-2 rounded-2xl">
            <ShieldCheck className="h-6 w-6 text-blue-600" />
            <h2 className="font-bold text-slate-900">WhatsApp Design Proof</h2>
            <p className="text-sm text-slate-600">
              We send a design proof on WhatsApp before printing—with revisions until you are satisfied.
            </p>
          </Card>
        </div>

        {/* NFC Pricing */}
        <div id="nfc-pricing" className="mt-16 scroll-mt-20">
          <h2 className="text-center text-3xl font-extrabold text-slate-900">
            Simple One-Time NFC Pricing
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            No hidden charges. Free delivery across India.
          </p>
          <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
            {NFC_PLANS.map((plan) => (
              <Card
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl p-6 ${
                  plan.highlight ? "border-2 border-red-600 ring-4 ring-red-50" : ""
                }`}
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">{plan.subtitle}</p>
                  <p className="mt-4 text-4xl font-extrabold text-slate-900">{plan.price}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
                    {plan.features.map((f) => (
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
                    plan.highlight
                      ? "bg-red-600 text-white hover:bg-red-700"
                      : "bg-slate-950 text-white hover:bg-slate-800"
                  }`}
                >
                  Order {plan.name}
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

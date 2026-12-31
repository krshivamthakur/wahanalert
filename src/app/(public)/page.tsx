import Link from "next/link";
import {
  QrCode,
  ShieldCheck,
  Smartphone,
  BellRing,
  Car,
  Bike,
  Home,
  Store,
  Building2,
  Check,
  Wifi,
  ArrowRight,
  Lock,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { HeroQrMockup } from "@/components/home/HeroQrMockup";
import { FaqAccordion } from "@/components/home/FaqAccordion";

const PRODUCTS = [
  {
    id: "car-tag",
    name: "Car QR Tag Pack",
    badge: "Most Popular",
    price: "₹299",
    subprice: "One-time · Front & Back Stickers",
    description:
      "Weatherproof windshield QR stickers for wrong parking, towing warnings, and emergencies—without exposing your phone number.",
    features: [
      "2x UV & rain-resistant windshield tags",
      "Instant scan alerts (no app for scanner)",
      "Masked contact & emergency SOS presets",
      "Lifetime validity · Zero renewal fees",
    ],
    icon: Car,
    ctaHref: "/dashboard/qr-codes/create",
    ctaLabel: "Get Car QR Tag",
    highlight: true,
  },
  {
    id: "bike-tag",
    name: "Bike & Scooter QR Tag",
    badge: "Two-Wheeler",
    price: "₹199",
    subprice: "One-time · Helmet + Body Combo",
    description:
      "Compact, scratch-resistant QR stickers built for motorcycles, scooters, and riding helmets.",
    features: [
      "2x compact water-resistant tags",
      "Emergency SOS & owner alert options",
      "Works with any smartphone camera",
      "Zero monthly subscription",
    ],
    icon: Bike,
    ctaHref: "/dashboard/qr-codes/create",
    ctaLabel: "Get Bike QR Tag",
    highlight: false,
  },
  {
    id: "nfc-pro",
    name: "NFC Professional Card",
    badge: "Tap + QR",
    price: "₹1,000",
    subprice: "One-time · 3 Years Hosting Included",
    description:
      "Tap once. Be remembered. Custom-printed PVC NFC card with QR backup, WhatsApp design proof, and free delivery across India.",
    features: [
      "Custom logo & brand color design",
      "Design proof on WhatsApp before print",
      "Tap-to-share on iOS & Android",
      "Editable digital profile + analytics",
    ],
    icon: Wifi,
    ctaHref: "/nfc",
    ctaLabel: "Explore NFC Cards",
    highlight: false,
  },
  {
    id: "home-tag",
    name: "Home / Gate QR Tag",
    badge: "Residential",
    price: "₹249",
    subprice: "One-time · Weatherproof Plate",
    description:
      "Smart QR for your main gate so neighbors or delivery partners can alert you if a gate is left open or a parcel arrives.",
    features: [
      "Gate Security & Unlocked Gate alerts",
      "Private visitor & delivery messages",
      "Hides home address & phone number",
      "Multi-member alert notifications",
    ],
    icon: Home,
    ctaHref: "/dashboard/qr-codes/create",
    ctaLabel: "Get Home QR Tag",
    highlight: false,
  },
  {
    id: "shop-tag",
    name: "Shop & Office QR Tag",
    badge: "Business",
    price: "₹299",
    subprice: "One-time · Shutter & Desk",
    description:
      "Let customers, couriers, or night-watchmen reach you for shutter alerts or inquiries without exposing your personal number.",
    features: [
      "Shutter / Gate unlocked alerts",
      "Customer & courier message inbox",
      "Instant email & push notifications",
      "Custom display name & subtitle",
    ],
    icon: Store,
    ctaHref: "/dashboard/qr-codes/create",
    ctaLabel: "Get Shop QR Tag",
    highlight: false,
  },
  {
    id: "fleet-pack",
    name: "Society & Fleet Bulk Pack",
    badge: "50–500+ Units",
    price: "Up to 40% Off",
    subprice: "Custom Branding · 5–7 Day Delivery",
    description:
      "Tailored for residential societies, RWAs, and commercial fleets with custom society branding and live GPS trip tracking.",
    features: [
      "Custom society or company logo printing",
      "Starter (50+), Growth (150+), Enterprise (500+)",
      "Live Fleet GPS Map & Trip Management",
      "Dedicated onboarding support",
    ],
    icon: Building2,
    ctaHref: "/society",
    ctaLabel: "View Society Plans",
    highlight: false,
  },
];

const STEPS = [
  {
    step: "01",
    title: "Stick it Once",
    desc: "Place the weatherproof QR tag on your windshield, helmet, or gate—or tap your custom NFC card.",
    icon: QrCode,
  },
  {
    step: "02",
    title: "Anyone Scans (No App)",
    desc: "Any smartphone camera scans the QR or taps the NFC card—opening a clean page in their browser instantly.",
    icon: Smartphone,
  },
  {
    step: "03",
    title: "Stay Reachable, Stay Private",
    desc: "Receive real-time alerts via Dashboard, Push, Email, SMS, or WhatsApp without ever revealing your phone number.",
    icon: BellRing,
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Dark Automotive Industrial Hero Section */}
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.22),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(234,88,12,0.12),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-22">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-md border border-orange-500/40 bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
              Stick it Once. Stay Reachable.
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Smart QR Safety Tags &amp;{" "}
              <span className="text-orange-400">
                NFC Cards
              </span>{" "}
              with 100% Privacy.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Let anyone contact you for wrong parking, towing warnings, gate security, or
              emergencies—without sharing your phone number or installing an app. Plus live GPS
              tracking for commercial fleets.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#products-section"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-orange-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/scan/WA-VEH-DEMO01"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-zinc-600 bg-zinc-900 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:border-orange-500 hover:bg-zinc-800"
              >
                Try Live QR Scan
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-zinc-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-orange-400" /> 100% Number Privacy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-orange-400" /> Zero App Needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-orange-400" /> Weatherproof &amp; Lifetime QR
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroQrMockup />
          </div>
        </div>
      </section>

      {/* Products Section (#products-section) */}
      <section id="products-section" className="scroll-mt-20 bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-md bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-orange-700">
              Products &amp; Pricing
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Smart QR Tags, NFC Cards &amp; Fleet Packs
            </h2>
            <p className="mt-3 text-sm text-zinc-600 sm:text-base">
              One-time purchase with zero hidden charges. Scans are always free.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => {
              const Icon = product.icon;
              return (
                <Card
                  key={product.id}
                  className={`flex flex-col justify-between rounded-lg p-6 transition hover:-translate-y-0.5 hover:shadow-xl ${
                    product.highlight
                      ? "border-2 border-orange-500 border-t-4 border-t-orange-500 shadow-md"
                      : "border-zinc-200 border-t-4 border-t-zinc-800"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-md bg-zinc-950 text-orange-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`rounded-md px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                          product.highlight
                            ? "bg-orange-500 text-white"
                            : "bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        {product.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-zinc-900">{product.name}</h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold text-zinc-900">{product.price}</span>
                      <span className="text-xs text-zinc-500">{product.subprice}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {product.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-zinc-100 pt-4 text-sm text-zinc-700">
                      {product.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={product.ctaHref}
                    className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold uppercase tracking-wide transition ${
                      product.highlight
                        ? "bg-orange-500 text-white hover:bg-orange-600"
                        : "bg-zinc-950 text-white hover:bg-zinc-800"
                    }`}
                  >
                    {product.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
              How It Works
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-zinc-900 sm:text-4xl">
              Reachable in 3 Simple Steps
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.step} className="relative space-y-3 rounded-lg border-l-4 border-l-orange-500 p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-orange-500 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xl font-black text-zinc-200">{s.step}</span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{s.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Society & Bulk Banner */}
      <section className="bg-zinc-100 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-xl border-t-4 border-orange-500 bg-zinc-950 p-7 text-white shadow-xl sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="space-y-4">
                <span className="inline-block rounded-md bg-orange-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
                  Societies &amp; Commercial Fleets
                </span>
                <h2 className="text-3xl font-extrabold sm:text-4xl">
                  Custom-Branded Bulk QR Packs for Your Society
                </h2>
                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Delivered in 5–7 working days with your society name printed on weatherproof
                  stickers, up to 40% bulk savings, and optional live GPS fleet tracking.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/society"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-orange-500 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-orange-600"
                  >
                    Explore Society Plans
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-600 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:border-orange-500 hover:bg-zinc-900"
                  >
                    Request Bulk Quote
                  </Link>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                  <p className="text-xs font-bold uppercase text-zinc-400">Starter</p>
                  <p className="mt-1 text-lg font-extrabold">50–149 Units</p>
                  <p className="mt-1 text-xs text-zinc-400">15% bulk discount</p>
                </div>
                <div className="rounded-lg border border-orange-500/60 bg-orange-500/10 p-4">
                  <p className="text-xs font-bold uppercase text-orange-300">Growth</p>
                  <p className="mt-1 text-lg font-extrabold">150–499 Units</p>
                  <p className="mt-1 text-xs text-zinc-300">Up to 30% off + branding</p>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                  <p className="text-xs font-bold uppercase text-emerald-300">Enterprise</p>
                  <p className="mt-1 text-lg font-extrabold">500+ Units</p>
                  <p className="mt-1 text-xs text-zinc-400">Up to 40% off + support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}

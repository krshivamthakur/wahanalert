"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, CheckCircle2, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [inquiryType, setInquiryType] = useState("Car / Bike QR Tag Order");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, inquiryType, message }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error || "Unable to send inquiry.");
        return;
      }
      setSubmitted(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <section className="border-b-4 border-orange-500 bg-zinc-950 py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-orange-500/40 bg-orange-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
            <MessageSquare className="h-3.5 w-3.5 text-orange-400" />
            Direct Human Support · No Bot Queues
          </span>
          <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">Contact &amp; Bulk Orders</h1>
          <p className="mt-3 text-sm text-zinc-300 sm:text-base">
            Have a question about Car/Bike QR tags, NFC Cards, Society bulk orders, or Fleet GPS?
            Our team replies directly.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-5">
          <div className="space-y-4 md:col-span-2">
            <Card className="space-y-5 rounded-2xl">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Email Support</p>
                  <p className="text-xs text-slate-600">info@yourdomain.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Society &amp; Fleet Desk</p>
                  <p className="text-xs text-slate-600">+91 98765 43210 (Mon–Sat, 9 AM – 7 PM)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Pilot Office</p>
                  <p className="text-xs text-slate-600">Patna, Bihar, India</p>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-3 text-xs text-slate-600">
                Looking for policies? View our{" "}
                <Link href="/privacy-policy" className="font-semibold text-red-600 hover:underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="font-semibold text-red-600 hover:underline">
                  Terms
                </Link>
                .
              </div>
            </Card>
          </div>

          <Card className="rounded-2xl md:col-span-3">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h2 className="mt-3 text-xl font-bold text-slate-900">Inquiry Received</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Thank you! Your message has been sent to <strong>info@yourdomain.in</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <p className="text-xs font-semibold text-red-600">{error}</p>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Phone / Email</label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Inquiry Type</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option>Car / Bike QR Tag Order</option>
                    <option>Society Bulk Order (50+ Units)</option>
                    <option>Smart NFC Card Order</option>
                    <option>Fleet &amp; GPS Tracking Demo</option>
                    <option>General Support / Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your quantity, society name, city, or question..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="min-h-[44px] w-full rounded-md bg-orange-500 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-orange-600 disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

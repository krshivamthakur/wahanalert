"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/Card";

function PublicAlertSubmitForm() {
  const params = useParams<{ qrCode: string }>();
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") || "Send Message";

  const [alertType, setAlertType] = useState(initialType);
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/public/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          qrCode: params.qrCode,
          alertType,
          visitorName: visitorName || undefined,
          visitorPhone: visitorPhone || undefined,
          message: message || undefined,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error || "Failed to send alert");
        return;
      }
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <Card className="mx-auto max-w-md space-y-3 border-emerald-200 bg-emerald-50/40 p-7 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h1 className="text-2xl font-bold text-slate-900">Owner Notified</h1>
        <p className="text-sm text-slate-600">
          Your <strong>{alertType}</strong> alert has been sent to the owner&apos;s dashboard and notification channels.
        </p>
        <Link
          href="/"
          className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Done
        </Link>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-lg space-y-5 p-6">
      <Link
        href={`/scan/${encodeURIComponent(params.qrCode)}`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to QR Options
      </Link>
      <h1 className="text-2xl font-bold text-slate-900">Send Alert to Owner</h1>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Alert Type</label>
          <input
            type="text"
            value={alertType}
            onChange={(e) => setAlertType(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Your Name (Optional)</label>
          <input
            type="text"
            value={visitorName}
            onChange={(e) => setVisitorName(e.target.value)}
            placeholder="e.g., Neighbor / Commuter"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Callback Phone (Optional)
          </label>
          <input
            type="tel"
            value={visitorPhone}
            onChange={(e) => setVisitorPhone(e.target.value)}
            placeholder="Only shared if you want a callback"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Message</label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Add helpful details (location, gate, urgency)..."
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="min-h-[44px] w-full rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {loading ? "Sending Alert..." : "Send Alert"}
        </button>
      </form>
    </Card>
  );
}

export default function PublicAlertPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <Suspense fallback={<div className="text-center text-sm text-slate-500">Loading…</div>}>
        <PublicAlertSubmitForm />
      </Suspense>
    </div>
  );
}

"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  QrCode,
  PhoneCall,
  Video,
  CheckCircle2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { QR_CATEGORY_META, type QRCategoryType } from "@/lib/constants/qr";

interface PublicQRInfo {
  token: string;
  category: QRCategoryType;
  displayName: string;
  subtitle?: string;
  allowCalls?: boolean;
  allowMessages?: boolean;
}

function PublicScanContent() {
  const params = useParams<{ qrCode: string }>();
  const router = useRouter();
  const code = params.qrCode;
  const [qr, setQr] = useState<PublicQRInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCallBox, setShowCallBox] = useState(false);
  const [callerName, setCallerName] = useState("");
  const [callerPhone, setCallerPhone] = useState("");
  const [reason, setReason] = useState("");
  const [callSent, setCallSent] = useState(false);
  const [callError, setCallError] = useState<string | null>(null);
  const [calling, setCalling] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await fetch(`/api/public/scan/${encodeURIComponent(code)}`);
        if (!ignore && res.ok) {
          const json = await res.json();
          setQr(json.qr ?? null);
        }
        void fetch(`/api/public/scan/${encodeURIComponent(code)}/event`, {
          method: "POST",
        });
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, [code]);

  async function startInternetCall(callType: "audio" | "video") {
    if (!qr) return;
    setCalling(true);
    try {
      const res = await fetch("/api/calls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          callerName: callerName || "QR Scanner",
          receiverName: qr.displayName,
          qrToken: qr.token,
          callType,
        }),
      });
      if (res.ok) {
        const j = await res.json();
        router.push(`/call/${j.call.id}`);
      }
    } finally {
      setCalling(false);
    }
  }

  async function handleCallSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!qr) return;
    setCalling(true);
    setCallError(null);
    try {
      const res = await fetch("/api/public/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          qrCode: qr.token,
          callerName: callerName || undefined,
          callerPhone,
          reason: reason || undefined,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        setCallError(j.error || "Unable to send call request.");
        return;
      }
      setCallSent(true);
    } finally {
      setCalling(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-sm text-slate-500">
        Loading WahanAlert QR…
      </div>
    );
  }

  if (!qr) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <Card className="max-w-md space-y-3 text-center">
          <AlertTriangle className="mx-auto h-10 w-10 text-amber-500" />
          <h1 className="text-xl font-bold text-slate-900">QR Code Not Found</h1>
          <p className="text-sm text-slate-600">
            This WahanAlert QR code is invalid or has been deactivated by the owner.
          </p>
        </Card>
      </div>
    );
  }

  const meta = QR_CATEGORY_META[qr.category];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-lg space-y-5">
        <Card className="space-y-3 text-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${meta.badgeClass}`}
          >
            <QrCode className="h-3.5 w-3.5" />
            {meta.label}
          </span>
          <h1 className="text-2xl font-bold text-slate-900">{qr.displayName}</h1>
          {qr.subtitle && <p className="text-sm text-slate-600">{qr.subtitle}</p>}
          <p className="inline-flex items-center justify-center gap-1.5 text-xs text-emerald-700">
            <ShieldCheck className="h-4 w-4" />
            Owner privacy protected — personal phone number is hidden
          </p>
        </Card>

        {/* Call / Contact Owner Section */}
        <Card className="border-red-200 bg-red-50/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
                <PhoneCall className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-slate-900">Call / Contact Owner</p>
                <p className="text-xs text-slate-600">
                  {qr.allowCalls
                    ? "Masked call relay enabled by owner"
                    : "Request an urgent private callback"}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={calling}
                onClick={() => startInternetCall("audio")}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Audio Call
              </button>
              <button
                type="button"
                disabled={calling}
                onClick={() => startInternetCall("video")}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
              >
                <Video className="h-3.5 w-3.5" />
                Video Call
              </button>
              <button
                type="button"
                onClick={() => setShowCallBox((prev) => !prev)}
                className="min-h-[38px] rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
              >
                {showCallBox ? "Close" : "Callback"}
              </button>
            </div>
          </div>

          {showCallBox && (
            <div className="mt-4 border-t border-red-200 pt-4">
              {callSent ? (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Call request sent! The owner has been notified to call you back.
                </div>
              ) : (
                <form onSubmit={handleCallSubmit} className="space-y-3">
                  {callError && (
                    <p className="text-xs font-medium text-red-700">{callError}</p>
                  )}
                  <input
                    type="tel"
                    required
                    value={callerPhone}
                    onChange={(e) => setCallerPhone(e.target.value)}
                    placeholder="Your phone number for callback *"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={callerName}
                    onChange={(e) => setCallerName(e.target.value)}
                    placeholder="Your name (optional)"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Reason (e.g., blocking gate, urgent)"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={calling}
                    className="min-h-[40px] w-full rounded-lg bg-slate-900 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60"
                  >
                    {calling ? "Sending Call Request..." : "Request Masked Call"}
                  </button>
                </form>
              )}
            </div>
          )}
        </Card>

        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Select an Alert Option
          </h2>
          {meta.options.map((opt) => (
            <Link
              key={opt.id}
              href={`/alert/${encodeURIComponent(qr.token)}?type=${encodeURIComponent(opt.label)}`}
              className="flex min-h-[60px] items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-red-300 hover:bg-red-50/30"
            >
              <div>
                <p className="font-bold text-slate-900">{opt.label}</p>
                <p className="text-xs text-slate-600">{opt.description}</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PublicScanPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-sm text-slate-500">
          Loading WahanAlert QR…
        </div>
      }
    >
      <PublicScanContent />
    </Suspense>
  );
}

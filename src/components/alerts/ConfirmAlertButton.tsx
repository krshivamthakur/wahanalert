"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ConfirmAlertButton({
  alertId,
  initialCount,
}: {
  alertId: string;
  initialCount: number;
}) {
  const [count, setCount] = useState(initialCount);
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleConfirm() {
    if (confirmed || loading) return;
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/alerts/${alertId}/confirm`, {
        method: "POST",
      });
      if (res.ok) {
        setCount((c) => c + 1);
        setConfirmed(true);
        setMessage("Thank you for confirming this incident.");
      } else {
        const data = await res.json().catch(() => ({}));
        setMessage(data.error || "Sign in to confirm incidents.");
      }
    } catch {
      setMessage("Unable to submit confirmation right now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={handleConfirm}
        disabled={confirmed || loading}
        className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60"
      >
        <CheckCircle2 className="h-4 w-4" />
        {confirmed ? "Confirmed" : "Confirm Still Active"} ({count})
      </button>
      {message && <p className="text-xs text-slate-600">{message}</p>}
    </div>
  );
}

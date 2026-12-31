"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Phone, Video, Clock, PhoneCall } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { CallRecordItem } from "@/features/calling/store";

export default function DashboardCallsPage() {
  const router = useRouter();
  const [calls, setCalls] = useState<CallRecordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await fetch("/api/calls");
        if (!ignore && res.ok) {
          const j = await res.json();
          setCalls(j.calls ?? []);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  async function startCall(callType: "audio" | "video") {
    setStarting(true);
    try {
      const res = await fetch("/api/calls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          callerName: "Owner Dashboard",
          receiverName: "Vehicle / Fleet Contact",
          callType,
        }),
      });
      if (res.ok) {
        const j = await res.json();
        router.push(`/call/${j.call.id}`);
      }
    } finally {
      setStarting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Internet Calls &amp; History</h1>
          <p className="text-sm text-slate-600">
            WebRTC one-to-one audio and video calls without exposing private phone numbers.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={starting}
            onClick={() => startCall("audio")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
          >
            <Phone className="h-3.5 w-3.5" />
            Audio Call
          </button>
          <button
            type="button"
            disabled={starting}
            onClick={() => startCall("video")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
          >
            <Video className="h-3.5 w-3.5" />
            Video Call
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading call history…</p>
      ) : (
        <div className="space-y-3">
          {calls.map((c) => (
            <Card key={c.id} className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  {c.callType === "video" ? (
                    <Video className="h-5 w-5" />
                  ) : (
                    <PhoneCall className="h-5 w-5" />
                  )}
                </span>
                <div>
                  <p className="font-bold text-slate-900">
                    {c.callerName} → {c.receiverName}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {c.callType.toUpperCase()} · {c.status} · {c.duration}s
                  </p>
                </div>
              </div>
              <Link
                href={`/call/${c.id}`}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Open Call
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

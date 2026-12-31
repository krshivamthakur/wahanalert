"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/Card";

function EditQRCodeInner() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE" | "REVOKED">("ACTIVE");
  const [allowMessages, setAllowMessages] = useState(true);
  const [allowCalls, setAllowCalls] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch(`/api/qr/${params.id}`);
      if (!ignore && res.ok) {
        const j = await res.json();
        setDisplayName(j.qr?.displayName ?? "");
        setSubtitle(j.qr?.subtitle ?? "");
        setStatus(j.qr?.status ?? "ACTIVE");
        setAllowMessages(j.qr?.allowMessages ?? true);
        setAllowCalls(j.qr?.allowCalls ?? false);
      }
      if (!ignore) setLoading(false);
    }
    void load();
    return () => {
      ignore = true;
    };
  }, [params.id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/qr/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName,
          subtitle,
          status,
          allowMessages,
          allowCalls,
        }),
      });
      if (res.ok) {
        router.push("/dashboard/qr-codes");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Link
        href="/dashboard/qr-codes"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to QR Manager
      </Link>
      <h1 className="text-2xl font-bold text-slate-900">Edit QR Code</h1>
      <Card>
        {loading ? (
          <p className="text-sm text-slate-500">Loading…</p>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Display Name</label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Subtitle</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "ACTIVE" | "INACTIVE" | "REVOKED")}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
                <option value="REVOKED">REVOKED</option>
              </select>
            </div>
            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
              <label className="flex items-center justify-between">
                <span>Allow visitor messages</span>
                <input
                  type="checkbox"
                  checked={allowMessages}
                  onChange={(e) => setAllowMessages(e.target.checked)}
                  className="h-4 w-4 accent-red-600"
                />
              </label>
              <label className="flex items-center justify-between">
                <span>Allow masked call requests</span>
                <input
                  type="checkbox"
                  checked={allowCalls}
                  onChange={(e) => setAllowCalls(e.target.checked)}
                  className="h-4 w-4 accent-red-600"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] w-full rounded-xl bg-red-600 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        )}
      </Card>
    </div>
  );
}

export default function EditQRCodePage() {
  return (
    <Suspense fallback={<div className="text-sm text-slate-500">Loading QR…</div>}>
      <EditQRCodeInner />
    </Suspense>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { QrPreview } from "@/components/qr/QrPreview";

const COLOR_THEMES = [
  { label: "Obsidian", hex: "#0f172a" },
  { label: "WahanAlert Red", hex: "#dc2626" },
  { label: "Royal Blue", hex: "#1d4ed8" },
  { label: "Emerald", hex: "#047857" },
];

export default function CreateQRCodePage() {
  const router = useRouter();
  const [category, setCategory] = useState<"VEHICLE" | "HOME" | "SHOP">("VEHICLE");
  const [displayName, setDisplayName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [fgColor, setFgColor] = useState("#0f172a");
  const [allowMessages, setAllowMessages] = useState(true);
  const [allowCalls, setAllowCalls] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const previewToken =
    category === "VEHICLE"
      ? "WA-VEH-PREVIEW"
      : category === "HOME"
      ? "WA-HOM-PREVIEW"
      : "WA-SHP-PREVIEW";

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/qr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          displayName,
          subtitle,
          allowMessages,
          allowCalls,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error || "Failed to generate QR code.");
        return;
      }
      router.push("/dashboard/qr-codes");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/dashboard/qr-codes"
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to QR Manager
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            QR Code Generator
          </h1>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <form onSubmit={handleCreate} className="space-y-4">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700">QR Category</label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(["VEHICLE", "HOME", "SHOP"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
                      category === cat
                        ? "border-red-600 bg-red-50 text-red-700"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Display Name</label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g., BR-01-XY-9999 or Kankarbagh Main Gate"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Subtitle / Placement (Optional)
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g., Front windshield / Society gate"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Sticker Color</label>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {COLOR_THEMES.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setFgColor(c.hex)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      fgColor === c.hex ? "border-slate-900 bg-slate-100" : "border-slate-200"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.label}
                  </button>
                ))}
              </div>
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
              disabled={loading}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
            >
              {loading ? "Generating..." : "Generate & Save QR Code"}
            </button>
          </form>
        </Card>

        <div className="space-y-3 lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Live Sticker Preview
          </p>
          <QrPreview
            token={previewToken}
            displayName={displayName || "Your Vehicle / Gate"}
            subtitle={subtitle || "Scan to alert owner privately"}
            category={category}
            fgColor={fgColor}
            size={210}
            showActions={false}
          />
        </div>
      </div>
    </div>
  );
}

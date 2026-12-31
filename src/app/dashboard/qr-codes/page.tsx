"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlusCircle, Search, Trash2, Edit3, ExternalLink, Power } from "lucide-react";
import { QrPreview } from "@/components/qr/QrPreview";
import { Card } from "@/components/ui/Card";
import type { ManagedQRCode } from "@/features/qr/store";

export default function QRCodesManagerPage() {
  const [qrCodes, setQrCodes] = useState<ManagedQRCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | "VEHICLE" | "HOME" | "SHOP">("ALL");

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await fetch("/api/qr");
        if (!ignore && res.ok) {
          const j = await res.json();
          setQrCodes(j.qrCodes ?? []);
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

  async function toggleStatus(qr: ManagedQRCode) {
    const nextStatus = qr.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    const res = await fetch(`/api/qr/${qr.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setQrCodes((prev) =>
        prev.map((item) => (item.id === qr.id ? { ...item, status: nextStatus } : item))
      );
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/qr/${id}`, { method: "DELETE" });
    if (res.ok) {
      setQrCodes((prev) => prev.filter((item) => item.id !== id));
    }
  }

  const filtered = qrCodes.filter((q) => {
    const matchesCat = categoryFilter === "ALL" || q.category === categoryFilter;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      q.displayName.toLowerCase().includes(term) ||
      q.token.toLowerCase().includes(term);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">QR Code Manager</h1>
          <p className="text-sm text-slate-600">
            Generate, download, pause, edit, or test-scan your Vehicle, Home, and Shop QR tags.
          </p>
        </div>
        <Link
          href="/dashboard/qr-codes/create"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700"
        >
          <PlusCircle className="h-4 w-4" />
          Generate QR Code
        </Link>
      </div>

      {/* Filters */}
      <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by vehicle number, gate name, or token..."
            className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "VEHICLE", "HOME", "SHOP"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                categoryFilter === cat
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Card>

      {loading ? (
        <p className="text-sm text-slate-500">Loading QR codes…</p>
      ) : filtered.length === 0 ? (
        <Card className="py-12 text-center text-sm text-slate-500">
          No QR codes match your filter. Click <strong>Generate QR Code</strong> to create one.
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((qr) => (
            <div key={qr.id} className="space-y-2.5">
              <QrPreview
                token={qr.token}
                displayName={qr.displayName}
                subtitle={qr.subtitle}
                category={qr.category}
              />
              <Card className="flex flex-wrap items-center justify-between gap-2 p-3 text-xs">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-bold ${
                    qr.status === "ACTIVE"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {qr.status}
                </span>
                <div className="flex items-center gap-1.5">
                  <Link
                    href={`/scan/${qr.token}`}
                    title="Test public scan"
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleStatus(qr)}
                    title={qr.status === "ACTIVE" ? "Pause QR" : "Activate QR"}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
                  >
                    <Power className="h-3.5 w-3.5" />
                  </button>
                  <Link
                    href={`/dashboard/qr-codes/${qr.id}/edit`}
                    title="Edit QR"
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(qr.id)}
                    title="Delete QR"
                    className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

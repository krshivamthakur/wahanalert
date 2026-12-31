"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlusCircle, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { QrPreview } from "@/components/qr/QrPreview";

interface AdminQRItem {
  id: string;
  token: string;
  category: "VEHICLE" | "HOME" | "SHOP";
  displayName: string;
  subtitle?: string;
  status: "ACTIVE" | "INACTIVE" | "REVOKED";
}

export default function AdminQRCodesPage() {
  const [qrCodes, setQrCodes] = useState<AdminQRItem[]>([]);
  const [unauthorized, setUnauthorized] = useState(false);
  const [category, setCategory] = useState<"VEHICLE" | "HOME" | "SHOP">("VEHICLE");
  const [displayName, setDisplayName] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/admin/qr-codes");
      if (ignore) return;
      if (res.status === 401 || res.status === 403) {
        setUnauthorized(true);
        return;
      }
      if (res.ok) {
        const j = await res.json();
        setQrCodes(j.qrCodes ?? []);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleQuickGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!displayName.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/qr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, displayName }),
      });
      if (res.ok) {
        const j = await res.json();
        if (j.qr) {
          setQrCodes((prev) => [j.qr, ...prev]);
          setDisplayName("");
        }
      }
    } finally {
      setCreating(false);
    }
  }

  async function updateStatus(id: string, status: AdminQRItem["status"]) {
    const res = await fetch("/api/admin/qr-codes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setQrCodes((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/qr/${id}`, { method: "DELETE" });
    if (res.ok) {
      setQrCodes((prev) => prev.filter((q) => q.id !== id));
    }
  }

  if (unauthorized) {
    return (
      <Card className="p-6 text-center text-sm">
        <Link href="/admin/login" className="font-bold text-red-600 hover:underline">
          Sign in as Admin to manage QR codes →
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Admin QR Generator &amp; Manager</h1>

      {/* Quick Generator */}
      <Card>
        <form onSubmit={handleQuickGenerate} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="sm:w-40">
            <label className="block text-xs font-semibold text-slate-600">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as "VEHICLE" | "HOME" | "SHOP")}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="VEHICLE">VEHICLE</option>
              <option value="HOME">HOME</option>
              <option value="SHOP">SHOP</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-600">Display Name</label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g., BR-01-XY-5555 or Society Gate A"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={creating}
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
          >
            <PlusCircle className="h-4 w-4" />
            {creating ? "Generating..." : "Generate QR"}
          </button>
        </form>
      </Card>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {qrCodes.map((qr) => (
          <div key={qr.id} className="space-y-2">
            <QrPreview
              token={qr.token}
              displayName={qr.displayName}
              subtitle={qr.subtitle}
              category={qr.category}
              size={180}
            />
            <Card className="flex flex-wrap items-center justify-between gap-2 p-3">
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold">
                {qr.status}
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => updateStatus(qr.id, "ACTIVE")}
                  className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800"
                >
                  Activate
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(qr.id, "REVOKED")}
                  className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800"
                >
                  Revoke
                </button>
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
    </div>
  );
}

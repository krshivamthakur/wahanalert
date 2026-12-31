"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Save, RotateCcw, Upload, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface DashboardProjectSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  brandColor: string;
  footerText: string;
  supportEmail: string;
  supportPhone: string;
  pilotCity: string;
  enableWebRTCCalling: boolean;
  enableMaskedCallback: boolean;
  showSocietyBanner: boolean;
  showNfcSection: boolean;
}

const BRAND_COLORS = [
  { label: "Safety Orange", hex: "#f97316" },
  { label: "Alert Red", hex: "#dc2626" },
  { label: "Royal Blue", hex: "#2563eb" },
  { label: "Emerald", hex: "#059669" },
];

export default function DashboardSettingsPage() {
  const [settings, setSettings] = useState<DashboardProjectSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/settings/public");
      if (!ignore && res.ok) {
        const j = await res.json();
        setSettings(j);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !settings) return;
    if (file.size > 350_000) {
      setSavedMsg("Please choose a logo image under 350 KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSettings({ ...settings, logoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSavedMsg(null);
    try {
      const res = await fetch("/api/settings/public", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setSavedMsg("Project settings saved! Refresh or navigate to see updated branding.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    setSaving(true);
    setSavedMsg(null);
    try {
      const res = await fetch("/api/settings/public", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true }),
      });
      if (res.ok) {
        const j = await res.json();
        setSettings(j.settings);
        setSavedMsg("Settings restored to defaults.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Account &amp; Project Settings</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/dashboard/settings/profile">
          <Card className="hover:border-slate-300">
            <h2 className="font-bold text-slate-900">Owner Profile</h2>
            <p className="mt-1 text-xs text-slate-500">Contact phone, WhatsApp &amp; company</p>
          </Card>
        </Link>
        <Link href="/dashboard/settings/security">
          <Card className="hover:border-slate-300">
            <h2 className="font-bold text-slate-900">Security &amp; Password</h2>
            <p className="mt-1 text-xs text-slate-500">Password &amp; session security</p>
          </Card>
        </Link>
        <Link href="/dashboard/settings/billing">
          <Card className="hover:border-slate-300">
            <h2 className="font-bold text-slate-900">Billing &amp; Plan</h2>
            <p className="mt-1 text-xs text-slate-500">Subscription &amp; invoices</p>
          </Card>
        </Link>
      </div>

      {settings && (
        <form onSubmit={handleSave} className="space-y-6">
          <Card className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Project Name, Logo &amp; Settings</h2>
                <p className="text-xs text-slate-500">
                  Customize your project name, logo, brand color, support contact, and features.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleReset}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-bold text-white hover:bg-orange-600 disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  {saving ? "Saving..." : "Save Settings"}
                </button>
              </div>
            </div>

            {savedMsg && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                {savedMsg}
              </div>
            )}

            {/* Logo Upload & Preview */}
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5">
                {settings.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={settings.logoUrl}
                    alt="Project logo preview"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <ImageIcon className="h-6 w-6 text-slate-400" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-base font-extrabold text-slate-900">{settings.siteName}</p>
                <p className="text-xs text-slate-500">{settings.tagline}</p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                <Upload className="h-3.5 w-3.5" />
                Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Project Name</label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Tagline</label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Logo URL or Path</label>
                <input
                  type="text"
                  value={settings.logoUrl}
                  onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Brand Accent Color</label>
                <div className="mt-1 flex flex-wrap gap-2">
                  {BRAND_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setSettings({ ...settings, brandColor: c.hex })}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                        settings.brandColor === c.hex
                          ? "border-slate-900 bg-slate-100"
                          : "border-slate-200"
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
              <div>
                <label className="block text-xs font-semibold text-slate-600">Support Email</label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Support Phone</label>
                <input
                  type="text"
                  value={settings.supportPhone}
                  onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Pilot / City</label>
                <input
                  type="text"
                  value={settings.pilotCity}
                  onChange={(e) => setSettings({ ...settings, pilotCity: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Footer Text</label>
                <input
                  type="text"
                  value={settings.footerText}
                  onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-3 pt-2 text-sm sm:grid-cols-2">
              <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                <span>Enable WebRTC Audio/Video Calls</span>
                <input
                  type="checkbox"
                  checked={settings.enableWebRTCCalling}
                  onChange={(e) =>
                    setSettings({ ...settings, enableWebRTCCalling: e.target.checked })
                  }
                  className="h-4 w-4 accent-orange-500"
                />
              </label>
              <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                <span>Enable Masked Callback Requests</span>
                <input
                  type="checkbox"
                  checked={settings.enableMaskedCallback}
                  onChange={(e) =>
                    setSettings({ ...settings, enableMaskedCallback: e.target.checked })
                  }
                  className="h-4 w-4 accent-orange-500"
                />
              </label>
              <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                <span>Show Society Bulk Section</span>
                <input
                  type="checkbox"
                  checked={settings.showSocietyBanner}
                  onChange={(e) =>
                    setSettings({ ...settings, showSocietyBanner: e.target.checked })
                  }
                  className="h-4 w-4 accent-orange-500"
                />
              </label>
              <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                <span>Show NFC Cards Section</span>
                <input
                  type="checkbox"
                  checked={settings.showNfcSection}
                  onChange={(e) =>
                    setSettings({ ...settings, showNfcSection: e.target.checked })
                  }
                  className="h-4 w-4 accent-orange-500"
                />
              </label>
            </div>
          </Card>
        </form>
      )}
    </div>
  );
}

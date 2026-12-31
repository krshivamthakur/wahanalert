"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Save, RotateCcw, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { ProjectSettings } from "@/features/admin/settings-store";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<ProjectSettings | null>(null);
  const [unauthorized, setUnauthorized] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/admin/settings");
      if (ignore) return;
      if (res.status === 401 || res.status === 403) {
        setUnauthorized(true);
        return;
      }
      if (res.ok) {
        const j = await res.json();
        setSettings(j.settings ?? null);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSavedMsg(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        const j = await res.json();
        setSettings(j.settings);
        setSavedMsg("Project settings saved successfully.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    setSaving(true);
    setSavedMsg(null);
    try {
      const res = await fetch("/api/admin/settings", {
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

  if (unauthorized) {
    return (
      <Card className="p-6 text-center text-sm">
        <Link href="/admin/login" className="font-bold text-red-600 hover:underline">
          Sign in as Admin to manage project settings →
        </Link>
      </Card>
    );
  }

  if (!settings) {
    return <p className="text-sm text-slate-500">Loading project settings…</p>;
  }

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Project Settings</h1>
          <p className="text-xs text-slate-500">
            Configure platform identity, QR &amp; WebRTC calling rules, notification channels, and alert radii.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-60"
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

      {/* Platform Identity */}
      <Card className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">1. Platform Identity</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600">Site Name</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Pilot City</label>
            <input
              type="text"
              value={settings.pilotCity}
              onChange={(e) => setSettings({ ...settings, pilotCity: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600">Tagline</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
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
        </div>
      </Card>

      {/* QR & Calling Controls */}
      <Card className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">2. QR, Calling &amp; Access Controls</h2>
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <span>Enable WebRTC Audio/Video Calls</span>
            <input
              type="checkbox"
              checked={settings.enableWebRTCCalling}
              onChange={(e) =>
                setSettings({ ...settings, enableWebRTCCalling: e.target.checked })
              }
              className="h-4 w-4 accent-red-600"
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
              className="h-4 w-4 accent-red-600"
            />
          </label>
          <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <span>Allow Public Registrations</span>
            <input
              type="checkbox"
              checked={settings.allowPublicRegistrations}
              onChange={(e) =>
                setSettings({ ...settings, allowPublicRegistrations: e.target.checked })
              }
              className="h-4 w-4 accent-red-600"
            />
          </label>
          <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <span>Maintenance Mode</span>
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={(e) =>
                setSettings({ ...settings, maintenanceMode: e.target.checked })
              }
              className="h-4 w-4 accent-red-600"
            />
          </label>
        </div>
      </Card>

      {/* Notification Channels & Alert Radii */}
      <Card className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          3. Notification Channels &amp; Alert Radii (km)
        </h2>
        <div className="grid gap-3 text-sm sm:grid-cols-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600">Low (km)</label>
            <input
              type="number"
              min={1}
              max={50}
              value={settings.lowRadiusKm}
              onChange={(e) =>
                setSettings({ ...settings, lowRadiusKm: Number(e.target.value) })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Medium (km)</label>
            <input
              type="number"
              min={1}
              max={50}
              value={settings.mediumRadiusKm}
              onChange={(e) =>
                setSettings({ ...settings, mediumRadiusKm: Number(e.target.value) })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">High (km)</label>
            <input
              type="number"
              min={1}
              max={50}
              value={settings.highRadiusKm}
              onChange={(e) =>
                setSettings({ ...settings, highRadiusKm: Number(e.target.value) })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Critical (km)</label>
            <input
              type="number"
              min={1}
              max={100}
              value={settings.criticalRadiusKm}
              onChange={(e) =>
                setSettings({ ...settings, criticalRadiusKm: Number(e.target.value) })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-3 pt-2 text-sm sm:grid-cols-4">
          <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <span>Push</span>
            <input
              type="checkbox"
              checked={settings.pushEnabled}
              onChange={(e) => setSettings({ ...settings, pushEnabled: e.target.checked })}
              className="h-4 w-4 accent-red-600"
            />
          </label>
          <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <span>Email</span>
            <input
              type="checkbox"
              checked={settings.emailEnabled}
              onChange={(e) => setSettings({ ...settings, emailEnabled: e.target.checked })}
              className="h-4 w-4 accent-red-600"
            />
          </label>
          <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <span>SMS</span>
            <input
              type="checkbox"
              checked={settings.smsEnabled}
              onChange={(e) => setSettings({ ...settings, smsEnabled: e.target.checked })}
              className="h-4 w-4 accent-red-600"
            />
          </label>
          <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <span>WhatsApp</span>
            <input
              type="checkbox"
              checked={settings.whatsappEnabled}
              onChange={(e) =>
                setSettings({ ...settings, whatsappEnabled: e.target.checked })
              }
              className="h-4 w-4 accent-red-600"
            />
          </label>
        </div>
      </Card>
    </form>
  );
}

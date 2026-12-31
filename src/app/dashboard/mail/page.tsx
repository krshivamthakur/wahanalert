"use client";

import { useEffect, useState } from "react";
import { Mail, Send, Settings, Trash2, CheckCircle2, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { MailLogEntry } from "@/lib/mail/mailer";

const TEMPLATES = [
  {
    label: "QR Alert Follow-up",
    subject: "[WahanAlert] Regarding your recent QR scan alert",
    message: "Hello, thank you for alerting us via our WahanAlert QR code. We have resolved the issue.",
  },
  {
    label: "Society Bulk Quote",
    subject: "WahanAlert Society QR Pack Proposal",
    message: "Hello, thank you for your Society QR inquiry. Our team can deliver custom-branded Car & Bike QR tags within 5-7 working days.",
  },
  {
    label: "Fleet Driver Onboarding",
    subject: "Welcome to WahanAlert Fleet Tracking",
    message: "Hello, your driver profile is active. Please sign in to the WahanAlert Driver App using your assigned PIN to start trip GPS tracking.",
  },
];

export default function DashboardMailPage() {
  const [tab, setTab] = useState<"compose" | "logs" | "smtp">("compose");
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [logs, setLogs] = useState<MailLogEntry[]>([]);
  const [search, setSearch] = useState("");

  // Compose state
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // SMTP config state
  const [fromEmail, setFromEmail] = useState("WahanAlert <info@yourdomain.in>");
  const [host, setHost] = useState("");
  const [port, setPort] = useState(587);
  const [secure, setSecure] = useState(false);
  const [user, setUser] = useState("info@yourdomain.in");
  const [pass, setPass] = useState("");
  const [savingSmtp, setSavingSmtp] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/dashboard/mail");
      if (!ignore && res.ok) {
        const j = await res.json();
        setSmtpConfigured(Boolean(j.smtpConfigured));
        setLogs(j.logs ?? []);
        if (j.config) {
          setFromEmail(j.config.fromEmail ?? "WahanAlert <info@yourdomain.in>");
          setHost(j.config.host ?? "");
          setPort(j.config.port ?? 587);
          setSecure(Boolean(j.config.secure));
          setUser(j.config.user ?? "info@yourdomain.in");
        }
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/dashboard/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, subject, message }),
      });
      if (res.ok) {
        const j = await res.json();
        if (j.log) setLogs((prev) => [j.log, ...prev]);
        setStatusMsg(
          j.log?.status === "SENT"
            ? "Email delivered via SMTP!"
            : "Email logged locally (configure SMTP Host, User & Password in SMTP Settings to send live)."
        );
        setTo("");
        setSubject("");
        setMessage("");
      }
    } finally {
      setSending(false);
    }
  }

  async function handleSaveSmtp(e: React.FormEvent) {
    e.preventDefault();
    setSavingSmtp(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/dashboard/mail", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fromEmail, host, port: Number(port), secure, user, pass }),
      });
      if (res.ok) {
        const j = await res.json();
        setSmtpConfigured(Boolean(j.smtpConfigured));
        setStatusMsg("SMTP mail configuration saved.");
        setPass("");
      }
    } finally {
      setSavingSmtp(false);
    }
  }

  async function handleDeleteLog(id: string) {
    const res = await fetch(`/api/dashboard/mail?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setLogs((prev) => prev.filter((l) => l.id !== id));
    }
  }

  const filteredLogs = logs.filter((l) => {
    const term = search.trim().toLowerCase();
    return (
      !term ||
      l.to.toLowerCase().includes(term) ||
      l.subject.toLowerCase().includes(term)
    );
  });

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mail Management System</h1>
          <p className="text-xs text-slate-500">
            Sender: <strong>{fromEmail}</strong> ·{" "}
            <span className={smtpConfigured ? "font-semibold text-emerald-700" : "font-semibold text-amber-700"}>
              {smtpConfigured ? "SMTP Connected" : "Local Preview Mode"}
            </span>
          </p>
        </div>
        <div className="flex gap-1.5 rounded-lg bg-white p-1 shadow-sm border border-slate-200">
          <button
            type="button"
            onClick={() => setTab("compose")}
            className={`rounded-md px-3 py-1.5 text-xs font-bold ${
              tab === "compose" ? "bg-orange-500 text-white" : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            Compose
          </button>
          <button
            type="button"
            onClick={() => setTab("logs")}
            className={`rounded-md px-3 py-1.5 text-xs font-bold ${
              tab === "logs" ? "bg-orange-500 text-white" : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            Sent Logs ({logs.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("smtp")}
            className={`rounded-md px-3 py-1.5 text-xs font-bold ${
              tab === "smtp" ? "bg-orange-500 text-white" : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            SMTP Settings
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          {statusMsg}
        </div>
      )}

      {tab === "compose" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <form onSubmit={handleSend} className="space-y-4">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Mail className="h-4 w-4 text-orange-500" /> Compose Email
              </h2>
              <div>
                <label className="block text-xs font-semibold text-slate-600">To Email</label>
                <input
                  type="email"
                  required
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="recipient@example.com"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Email subject"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Message</label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your email message..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-orange-500 px-5 py-2 text-xs font-bold text-white hover:bg-orange-600 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                {sending ? "Sending..." : "Send Email"}
              </button>
            </form>
          </Card>

          <Card className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Quick Templates</h2>
            {TEMPLATES.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => {
                  setSubject(t.subject);
                  setMessage(t.message);
                }}
                className="w-full rounded-lg border border-slate-200 p-3 text-left transition hover:border-orange-300 hover:bg-orange-50/40"
              >
                <p className="text-xs font-bold text-slate-900">{t.label}</p>
                <p className="mt-1 line-clamp-2 text-[11px] text-slate-500">{t.message}</p>
              </button>
            ))}
          </Card>
        </div>
      )}

      {tab === "logs" && (
        <Card className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search mail logs by recipient or subject..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm"
            />
          </div>

          {filteredLogs.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No emails sent or logged yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {filteredLogs.map((l) => (
                <div
                  key={l.id}
                  className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-slate-200 p-3 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{l.subject}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          l.status === "SENT"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {l.status}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">
                      From: {l.from} → To: <strong>{l.to}</strong>
                    </p>
                    {l.bodyPreview && <p className="mt-1 text-slate-500">{l.bodyPreview}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteLog(l.id)}
                    title="Delete log"
                    className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {tab === "smtp" && (
        <Card>
          <form onSubmit={handleSaveSmtp} className="space-y-4">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Settings className="h-4 w-4 text-orange-500" /> Own Domain SMTP Settings (info@yourdomain.in)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600">From Email</label>
                <input
                  type="text"
                  required
                  value={fromEmail}
                  onChange={(e) => setFromEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">SMTP Host</label>
                <input
                  type="text"
                  value={host}
                  onChange={(e) => setHost(e.target.value)}
                  placeholder="smtp.yourdomain.in"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">SMTP Port</label>
                <input
                  type="number"
                  value={port}
                  onChange={(e) => setPort(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">SMTP Username</label>
                <input
                  type="text"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">SMTP Password</label>
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="Enter SMTP password to update"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={secure}
                onChange={(e) => setSecure(e.target.checked)}
                className="h-4 w-4 accent-orange-500"
              />
              Use SSL/TLS (port 465)
            </label>
            <button
              type="submit"
              disabled={savingSmtp}
              className="min-h-[40px] rounded-lg bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              {savingSmtp ? "Saving..." : "Save SMTP Settings"}
            </button>
          </form>
        </Card>
      )}
    </div>
  );
}

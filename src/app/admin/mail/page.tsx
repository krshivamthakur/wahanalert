"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { MailLogEntry } from "@/lib/mail/mailer";

export default function AdminMailPage() {
  const [fromEmail, setFromEmail] = useState("WahanAlert <info@yourdomain.in>");
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [logs, setLogs] = useState<MailLogEntry[]>([]);
  const [unauthorized, setUnauthorized] = useState(false);

  const [to, setTo] = useState("info@yourdomain.in");
  const [subject, setSubject] = useState("Test Email from WahanAlert");
  const [message, setMessage] = useState("SMTP test from info@yourdomain.in");
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch("/api/admin/mail");
      if (ignore) return;
      if (res.status === 401 || res.status === 403) {
        setUnauthorized(true);
        return;
      }
      if (res.ok) {
        const j = await res.json();
        setFromEmail(j.from ?? "WahanAlert <info@yourdomain.in>");
        setSmtpConfigured(Boolean(j.smtpConfigured));
        setLogs(j.logs ?? []);
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleSendTest(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, subject, message }),
      });
      if (res.ok) {
        const j = await res.json();
        if (j.log) setLogs((prev) => [j.log, ...prev]);
        setStatusMsg(
          j.log?.status === "SENT"
            ? "Email sent via SMTP!"
            : "Email logged locally (add SMTP_HOST, SMTP_USER, SMTP_PASS in .env.local for live delivery)."
        );
      }
    } finally {
      setSending(false);
    }
  }

  if (unauthorized) {
    return (
      <Card className="p-6 text-center text-sm">
        <Link href="/admin/login" className="font-bold text-red-600 hover:underline">
          Sign in as Admin to access Mail System →
        </Link>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Own Mail System</h1>
          <p className="text-xs text-slate-500">
            Sender: <strong>{fromEmail}</strong> · Status:{" "}
            <span className={smtpConfigured ? "font-semibold text-emerald-700" : "font-semibold text-amber-700"}>
              {smtpConfigured ? "SMTP Connected" : "Local Log Mode (set SMTP_* in .env.local)"}
            </span>
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSendTest} className="space-y-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Mail className="h-4 w-4 text-orange-500" /> Send Email from info@yourdomain.in
          </h2>
          {statusMsg && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              {statusMsg}
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600">To Email</label>
              <input
                type="email"
                required
                value={to}
                onChange={(e) => setTo(e.target.value)}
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
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Message</label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white hover:bg-orange-600 disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            {sending ? "Sending..." : "Send Email"}
          </button>
        </form>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">Mail Delivery Log</h2>
        {logs.length === 0 ? (
          <p className="text-xs text-slate-500">No emails sent in this session yet.</p>
        ) : (
          <div className="space-y-2">
            {logs.map((l) => (
              <div key={l.id} className="rounded-lg border border-slate-200 p-3 text-xs">
                <div className="flex items-center justify-between font-semibold">
                  <span>{l.subject}</span>
                  <span className={l.status === "SENT" ? "text-emerald-700" : "text-amber-700"}>
                    {l.status}
                  </span>
                </div>
                <p className="mt-1 text-slate-600">
                  From: {l.from} → To: {l.to}
                </p>
                <p className="mt-0.5 text-slate-400">{l.providerInfo}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

import nodemailer from "nodemailer";
import crypto from "node:crypto";

export const OWNER_INBOX_EMAIL = "info@yourdomain.in";

export interface SmtpRuntimeConfig {
  fromEmail: string;
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
}

export interface MailLogEntry {
  id: string;
  from: string;
  to: string;
  subject: string;
  bodyPreview?: string;
  status: "SENT" | "LOGGED_LOCAL";
  providerInfo: string;
  createdAt: string;
}

const globalMailState = globalThis as unknown as {
  __wahanalertMailLogs?: MailLogEntry[];
  __wahanalertSmtpConfig?: SmtpRuntimeConfig;
};

export function getSmtpConfig(): SmtpRuntimeConfig {
  if (!globalMailState.__wahanalertSmtpConfig) {
    globalMailState.__wahanalertSmtpConfig = {
      fromEmail: process.env.EMAIL_FROM || "WahanAlert <info@yourdomain.in>",
      host: process.env.SMTP_HOST || "",
      port: Number(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      user: process.env.SMTP_USER || "info@yourdomain.in",
      pass: process.env.SMTP_PASS || "",
    };
  }
  return globalMailState.__wahanalertSmtpConfig;
}

export function updateSmtpConfig(patch: Partial<SmtpRuntimeConfig>): SmtpRuntimeConfig {
  const current = getSmtpConfig();
  const next = { ...current, ...patch };
  globalMailState.__wahanalertSmtpConfig = next;
  return next;
}

export const DEFAULT_FROM_EMAIL = getSmtpConfig().fromEmail;

function getMailLogs(): MailLogEntry[] {
  if (!globalMailState.__wahanalertMailLogs) {
    globalMailState.__wahanalertMailLogs = [];
  }
  return globalMailState.__wahanalertMailLogs;
}

export function listMailLogs(): MailLogEntry[] {
  return getMailLogs();
}

export function deleteMailLog(id: string): boolean {
  const logs = getMailLogs();
  const before = logs.length;
  globalMailState.__wahanalertMailLogs = logs.filter((l) => l.id !== id);
  return globalMailState.__wahanalertMailLogs.length < before;
}

export function isSmtpConfigured(): boolean {
  const cfg = getSmtpConfig();
  return Boolean(cfg.host && cfg.user && cfg.pass);
}

export async function sendMail(input: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}): Promise<MailLogEntry> {
  const cfg = getSmtpConfig();
  const from = cfg.fromEmail || DEFAULT_FROM_EMAIL;
  const logs = getMailLogs();

  if (isSmtpConfigured()) {
    try {
      const transporter = nodemailer.createTransport({
        host: cfg.host,
        port: cfg.port,
        secure: cfg.secure,
        auth: {
          user: cfg.user,
          pass: cfg.pass,
        },
      });

      const info = await transporter.sendMail({
        from,
        to: input.to,
        subject: input.subject,
        text: input.text,
        html: input.html,
      });

      const entry: MailLogEntry = {
        id: `mail-${crypto.randomBytes(4).toString("hex")}`,
        from,
        to: input.to,
        subject: input.subject,
        bodyPreview: input.text?.slice(0, 140),
        status: "SENT",
        providerInfo: info.messageId || "SMTP accepted",
        createdAt: new Date().toISOString(),
      };
      logs.unshift(entry);
      return entry;
    } catch (err) {
      const entry: MailLogEntry = {
        id: `mail-${crypto.randomBytes(4).toString("hex")}`,
        from,
        to: input.to,
        subject: input.subject,
        bodyPreview: input.text?.slice(0, 140),
        status: "LOGGED_LOCAL",
        providerInfo: `SMTP error fallback: ${String(err)}`,
        createdAt: new Date().toISOString(),
      };
      logs.unshift(entry);
      return entry;
    }
  }

  const entry: MailLogEntry = {
    id: `mail-${crypto.randomBytes(4).toString("hex")}`,
    from,
    to: input.to,
    subject: input.subject,
    bodyPreview: input.text?.slice(0, 140),
    status: "LOGGED_LOCAL",
    providerInfo: "Configure SMTP Host, User & Password in Mail Settings to deliver live.",
    createdAt: new Date().toISOString(),
  };
  logs.unshift(entry);
  return entry;
}

export async function sendQRAlertEmail(params: {
  to: string;
  qrDisplayName: string;
  qrToken: string;
  alertType: string;
  message: string;
}) {
  return sendMail({
    to: params.to,
    subject: `[WahanAlert] ${params.alertType} — ${params.qrDisplayName}`,
    text: `Alert Type: ${params.alertType}\nQR: ${params.qrDisplayName} (${params.qrToken})\nMessage: ${params.message}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;border:1px solid #e2e8f0;border-top:4px solid #f97316;border-radius:8px;padding:20px;">
        <h2 style="margin:0 0 8px;color:#0f172a;">New WahanAlert Notification</h2>
        <p style="margin:0 0 12px;color:#475569;font-size:14px;">
          <strong>${params.alertType}</strong> on <strong>${params.qrDisplayName}</strong> (${params.qrToken})
        </p>
        <p style="background:#f8fafc;padding:12px;border-radius:6px;color:#0f172a;font-size:14px;">
          ${params.message}
        </p>
        <p style="margin:16px 0 0;font-size:12px;color:#64748b;">
          Sent via WahanAlert (${OWNER_INBOX_EMAIL})
        </p>
      </div>
    `,
  });
}

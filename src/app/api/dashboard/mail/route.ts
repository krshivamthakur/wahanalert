import { NextResponse } from "next/server";
import { z } from "zod";
import {
  deleteMailLog,
  getSmtpConfig,
  isSmtpConfigured,
  listMailLogs,
  sendMail,
  updateSmtpConfig,
} from "@/lib/mail/mailer";

const sendMailSchema = z.object({
  to: z.string().trim().email(),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(2).max(3000),
});

const smtpConfigSchema = z.object({
  fromEmail: z.string().trim().min(3).max(120),
  host: z.string().trim().max(120),
  port: z.number().int().min(1).max(65535),
  secure: z.boolean(),
  user: z.string().trim().max(120),
  pass: z.string().max(200).optional(),
});

export async function GET() {
  const cfg = getSmtpConfig();
  return NextResponse.json({
    smtpConfigured: isSmtpConfigured(),
    config: {
      fromEmail: cfg.fromEmail,
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      user: cfg.user,
      hasPassword: Boolean(cfg.pass),
    },
    logs: listMailLogs(),
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = sendMailSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email payload" }, { status: 400 });
  }

  const log = await sendMail({
    to: parsed.data.to,
    subject: parsed.data.subject,
    text: parsed.data.message,
    html: `<div style="font-family:Arial,sans-serif;padding:16px;border-top:4px solid #f97316;"><p>${parsed.data.message}</p><hr/><small>Sent from ${getSmtpConfig().fromEmail}</small></div>`,
  });

  return NextResponse.json({ log }, { status: 201 });
}

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = smtpConfigSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid SMTP settings" }, { status: 400 });
  }

  const { pass, ...rest } = parsed.data;
  const updated = updateSmtpConfig({
    ...rest,
    ...(pass && pass.trim().length > 0 ? { pass } : {}),
  });

  return NextResponse.json({
    smtpConfigured: isSmtpConfigured(),
    config: {
      fromEmail: updated.fromEmail,
      host: updated.host,
      port: updated.port,
      secure: updated.secure,
      user: updated.user,
      hasPassword: Boolean(updated.pass),
    },
  });
}

export async function DELETE(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Mail log id required" }, { status: 400 });
  const deleted = deleteMailLog(id);
  return NextResponse.json({ deleted });
}

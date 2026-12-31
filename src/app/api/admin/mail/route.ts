import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminSession } from "@/features/admin/store";
import {
  DEFAULT_FROM_EMAIL,
  isSmtpConfigured,
  listMailLogs,
  sendMail,
} from "@/lib/mail/mailer";

const testMailSchema = z.object({
  to: z.string().trim().email(),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(2).max(2000),
});

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  return NextResponse.json({
    from: DEFAULT_FROM_EMAIL,
    smtpConfigured: isSmtpConfigured(),
    logs: listMailLogs(),
  });
}

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  const body = await request.json().catch(() => null);
  const parsed = testMailSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email payload" }, { status: 400 });
  }

  const log = await sendMail({
    to: parsed.data.to,
    subject: parsed.data.subject,
    text: parsed.data.message,
    html: `<div style="font-family:Arial,sans-serif;padding:16px;"><p>${parsed.data.message}</p><hr/><small>Sent from ${DEFAULT_FROM_EMAIL}</small></div>`,
  });

  return NextResponse.json({ log }, { status: 201 });
}

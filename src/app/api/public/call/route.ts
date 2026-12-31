import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getPublicQRByToken } from "@/features/qr/store";
import { OWNER_INBOX_EMAIL, sendQRAlertEmail } from "@/lib/mail/mailer";

const callRequestSchema = z.object({
  qrCode: z.string().trim().min(4),
  callerName: z.string().trim().max(80).optional(),
  callerPhone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{8,16}$/, "Enter a valid phone number"),
  reason: z.string().trim().max(300).optional(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = callRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid callback phone number." },
      { status: 400 }
    );
  }

  const qr = await getPublicQRByToken(parsed.data.qrCode);
  if (!qr) {
    return NextResponse.json({ error: "QR code not found or inactive" }, { status: 404 });
  }

  if (isDatabaseConfigured()) {
    try {
      const dbQr = await prisma.qRCode.findUnique({
        where: { token: parsed.data.qrCode },
        select: { id: true, userId: true, displayName: true },
      });
      if (dbQr) {
        await prisma.alert.create({
          data: {
            userId: dbQr.userId,
            qrCodeId: dbQr.id,
            alertType: "Contact Owner (Call Request)",
            visitorName: parsed.data.callerName || null,
            visitorPhone: parsed.data.callerPhone,
            message:
              parsed.data.reason ||
              `Visitor requested a callback at ${parsed.data.callerPhone}`,
          },
        });

        await prisma.notification.create({
          data: {
            userId: dbQr.userId,
            title: `Call Request — ${dbQr.displayName}`,
            body: `Caller ${parsed.data.callerName || "Visitor"} (${parsed.data.callerPhone}) requested a callback.`,
            type: "call_request",
          },
        });
      }
    } catch {
      // Fallback to preview response if PostgreSQL is not running locally
    }
  }

  void sendQRAlertEmail({
    to: OWNER_INBOX_EMAIL,
    qrDisplayName: qr.displayName,
    qrToken: qr.token,
    alertType: "Masked Callback Request",
    message: `Caller ${parsed.data.callerName || "Visitor"} (${parsed.data.callerPhone}) requested a callback. Reason: ${parsed.data.reason || "Not specified"}`,
  });

  return NextResponse.json(
    {
      ok: true,
      mode: qr.allowCalls ? "masked_relay_or_callback" : "callback_request",
      message:
        "Call request sent privately to the owner. Their personal phone number remains protected.",
    },
    { status: 201 }
  );
}

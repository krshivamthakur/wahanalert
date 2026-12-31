import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { publicAlertSubmitSchema } from "@/lib/validations/qr";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = publicAlertSubmitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid alert submission" }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, preview: true }, { status: 201 });
  }

  try {
    const qr = await prisma.qRCode.findUnique({
      where: { token: parsed.data.qrCode },
      select: { id: true, userId: true, displayName: true, status: true },
    });

    if (!qr || qr.status !== "ACTIVE") {
      return NextResponse.json({ ok: true, preview: true }, { status: 201 });
    }

    const alert = await prisma.alert.create({
      data: {
        userId: qr.userId,
        qrCodeId: qr.id,
        alertType: parsed.data.alertType,
        visitorName: parsed.data.visitorName || null,
        visitorPhone: parsed.data.visitorPhone || null,
        message: parsed.data.message || null,
        latitude: parsed.data.latitude ?? null,
        longitude: parsed.data.longitude ?? null,
      },
    });

    await prisma.notification.create({
      data: {
        userId: qr.userId,
        title: `${parsed.data.alertType} — ${qr.displayName}`,
        body: parsed.data.message || "New visitor alert received via QR scan.",
        type: "qr_alert",
      },
    });

    return NextResponse.json({ alertId: alert.id }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: true, preview: true }, { status: 201 });
  }
}

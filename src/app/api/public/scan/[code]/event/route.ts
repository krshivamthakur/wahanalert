import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function POST(
  request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ recorded: true, preview: true });
  }

  try {
    const qr = await prisma.qRCode.findUnique({
      where: { token: code },
      select: { id: true, userId: true, displayName: true, category: true },
    });
    if (!qr) return NextResponse.json({ recorded: false }, { status: 404 });

    await prisma.qRScan.create({
      data: {
        qrCodeId: qr.id,
        userAgent: request.headers.get("user-agent") || undefined,
      },
    });

    return NextResponse.json({ recorded: true });
  } catch {
    return NextResponse.json({ recorded: false });
  }
}

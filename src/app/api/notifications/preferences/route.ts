import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth/session";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function GET() {
  const session = await getCurrentSession();
  if (!session || !isDatabaseConfigured()) {
    return NextResponse.json({
      pushEnabled: true,
      emailEnabled: true,
      smsEnabled: false,
      whatsappEnabled: false,
    });
  }

  const prefs = await prisma.notificationPreference.findUnique({
    where: { userId: session.userId },
  });
  return NextResponse.json(prefs ?? { pushEnabled: true, emailEnabled: true, smsEnabled: false, whatsappEnabled: false });
}

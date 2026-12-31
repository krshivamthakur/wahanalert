import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getCurrentSession, hashPassword } from "@/lib/auth/session";
import { createDriverSchema } from "@/lib/validations/fleet";

export async function GET() {
  const session = await getCurrentSession();
  if (!session || !isDatabaseConfigured()) return NextResponse.json({ drivers: [], preview: true });

  const drivers = await prisma.driver.findMany({
    where: { userId: session.userId },
    select: { id: true, name: true, phone: true, licenseNo: true, fleetId: true, isActive: true, createdAt: true },
  });
  return NextResponse.json({ drivers });
}

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = createDriverSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid driver data" }, { status: 400 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const driver = await prisma.driver.create({
    data: {
      userId: session.userId,
      fleetId: parsed.data.fleetId || null,
      name: parsed.data.name,
      phone: parsed.data.phone,
      licenseNo: parsed.data.licenseNo || null,
      pinHash: hashPassword(parsed.data.pin),
    },
    select: { id: true, name: true, phone: true, isActive: true },
  });
  return NextResponse.json({ driver }, { status: 201 });
}

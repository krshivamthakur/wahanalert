import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getCurrentSession } from "@/lib/auth/session";
import { createTripSchema } from "@/lib/validations/fleet";

export async function GET() {
  const session = await getCurrentSession();
  if (!session || !isDatabaseConfigured()) return NextResponse.json({ trips: [], preview: true });

  const trips = await prisma.trip.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ trips });
}

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = createTripSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid trip data" }, { status: 400 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const trip = await prisma.trip.create({
    data: {
      userId: session.userId,
      fleetId: parsed.data.fleetId || null,
      vehicleId: parsed.data.vehicleId,
      driverId: parsed.data.driverId,
      startLabel: parsed.data.startLabel,
      status: "ACTIVE",
      startedAt: new Date(),
    },
  });
  return NextResponse.json({ trip }, { status: 201 });
}

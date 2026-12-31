import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getCurrentSession } from "@/lib/auth/session";
import { createVehicleSchema } from "@/lib/validations/fleet";

export async function GET() {
  const session = await getCurrentSession();
  if (!session || !isDatabaseConfigured()) return NextResponse.json({ vehicles: [], preview: true });

  const vehicles = await prisma.vehicle.findMany({ where: { userId: session.userId } });
  return NextResponse.json({ vehicles });
}

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = createVehicleSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid vehicle data" }, { status: 400 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const vehicle = await prisma.vehicle.create({
    data: {
      userId: session.userId,
      fleetId: parsed.data.fleetId || null,
      registrationNumber: parsed.data.registrationNumber,
      makeModel: parsed.data.makeModel || null,
      vehicleType: parsed.data.vehicleType || null,
    },
  });
  return NextResponse.json({ vehicle }, { status: 201 });
}

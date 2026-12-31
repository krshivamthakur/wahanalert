import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { DEMO_FLEET_VEHICLES } from "@/features/qr/demo-data";

export async function GET(
  _request: Request,
  context: { params: Promise<{ tripId: string }> }
) {
  const { tripId } = await context.params;
  if (!isDatabaseConfigured()) {
    const demo = DEMO_FLEET_VEHICLES.find((v) => v.tripId === tripId);
    return NextResponse.json({ route: demo?.routePoints ?? [] });
  }

  const points = await prisma.tripLocation.findMany({
    where: { tripId },
    orderBy: { recordedAt: "asc" },
  });
  return NextResponse.json({ route: points });
}

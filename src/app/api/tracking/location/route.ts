import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { trackingLocationSchema } from "@/lib/validations/fleet";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = trackingLocationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid GPS payload" }, { status: 400 });

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ recorded: true, preview: true }, { status: 201 });
  }

  const trip = await prisma.trip.findUnique({
    where: { id: parsed.data.tripId },
    select: { id: true, status: true },
  });
  if (!trip || trip.status !== "ACTIVE") {
    return NextResponse.json({ error: "Trip is not active" }, { status: 400 });
  }

  const point = await prisma.tripLocation.create({
    data: {
      tripId: parsed.data.tripId,
      latitude: parsed.data.latitude,
      longitude: parsed.data.longitude,
      accuracyM: parsed.data.accuracyM ?? null,
      speedKmh: parsed.data.speedKmh ?? null,
      heading: parsed.data.heading ?? null,
    },
  });

  return NextResponse.json({ point }, { status: 201 });
}

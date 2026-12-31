import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getCurrentSession } from "@/lib/auth/session";

export async function PATCH(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const session = await getCurrentSession();
  if (!session || !isDatabaseConfigured()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const trip = await prisma.trip.updateMany({
    where: { id, userId: session.userId, status: "ACTIVE" },
    data: { status: "COMPLETED", endedAt: new Date() },
  });
  return NextResponse.json({ updated: trip.count });
}

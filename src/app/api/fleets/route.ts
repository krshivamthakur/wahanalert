import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getCurrentSession } from "@/lib/auth/session";
import { createFleetSchema } from "@/lib/validations/fleet";

export async function GET() {
  const session = await getCurrentSession();
  if (!session || !isDatabaseConfigured()) {
    return NextResponse.json({ fleets: [], preview: true });
  }
  const fleets = await prisma.fleet.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ fleets });
}

export async function POST(request: Request) {
  const session = await getCurrentSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = createFleetSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid fleet data" }, { status: 400 });

  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const fleet = await prisma.fleet.create({
    data: {
      userId: session.userId,
      name: parsed.data.name,
      description: parsed.data.description || null,
    },
  });
  return NextResponse.json({ fleet }, { status: 201 });
}

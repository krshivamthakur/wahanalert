import { NextResponse } from "next/server";
import { z } from "zod";
import {
  listAdminSubscriptions,
  requireAdminSession,
  updateAdminSubscription,
} from "@/features/admin/store";

const patchSubSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["ACTIVE", "PAUSED", "CANCELLED"]),
});

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  const subscriptions = await listAdminSubscriptions();
  return NextResponse.json({ subscriptions });
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  const body = await request.json().catch(() => null);
  const parsed = patchSubSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const subscription = await updateAdminSubscription(parsed.data.id, parsed.data.status);
  return NextResponse.json({ subscription });
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { listAdminAlerts, requireAdminSession, updateAdminAlertStatus } from "@/features/admin/store";

const patchAlertSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["NEW", "ACKNOWLEDGED", "RESOLVED", "DISMISSED"]),
});

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  const alerts = await listAdminAlerts();
  return NextResponse.json({ alerts });
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  const body = await request.json().catch(() => null);
  const parsed = patchAlertSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const alert = await updateAdminAlertStatus(parsed.data.id, parsed.data.status);
  return NextResponse.json({ alert });
}

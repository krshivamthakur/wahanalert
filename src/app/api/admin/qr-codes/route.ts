import { NextResponse } from "next/server";
import { z } from "zod";
import { listAdminQRCodes, requireAdminSession, updateAdminQRStatus } from "@/features/admin/store";

const patchQrSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["ACTIVE", "INACTIVE", "REVOKED"]),
});

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  const qrCodes = await listAdminQRCodes();
  return NextResponse.json({ qrCodes });
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  const body = await request.json().catch(() => null);
  const parsed = patchQrSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const qr = await updateAdminQRStatus(parsed.data.id, parsed.data.status);
  return NextResponse.json({ qr });
}

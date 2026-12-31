import { NextResponse } from "next/server";
import { z } from "zod";
import {
  deleteManagedQRCode,
  getQRCodeById,
  updateManagedQRCode,
} from "@/features/qr/store";

const patchQRSchema = z.object({
  category: z.enum(["VEHICLE", "HOME", "SHOP"]).optional(),
  displayName: z.string().trim().min(2).max(100).optional(),
  subtitle: z.string().trim().max(120).optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "REVOKED"]).optional(),
  allowMessages: z.boolean().optional(),
  allowCalls: z.boolean().optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const qr = await getQRCodeById(id);
  if (!qr) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ qr });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = patchQRSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  const updated = await updateManagedQRCode(id, parsed.data);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ qr: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const deleted = await deleteManagedQRCode(id);
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ deleted: true });
}

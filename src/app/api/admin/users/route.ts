import { NextResponse } from "next/server";
import { z } from "zod";
import { listAdminUsers, requireAdminSession, updateAdminUser } from "@/features/admin/store";

const patchUserSchema = z.object({
  id: z.string().min(1),
  isActive: z.boolean().optional(),
  role: z.enum(["OWNER", "ADMIN"]).optional(),
});

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  const users = await listAdminUsers();
  return NextResponse.json({ users });
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  const body = await request.json().catch(() => null);
  const parsed = patchUserSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const updated = await updateAdminUser(parsed.data.id, {
    isActive: parsed.data.isActive,
    role: parsed.data.role,
  });
  return NextResponse.json({ user: updated });
}

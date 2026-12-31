import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createAdminUser,
  deleteAdminUser,
  listAdminUsers,
  requireAdminSession,
  updateAdminUser,
} from "@/features/admin/store";

const createUserSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  password: z.string().min(6).max(100),
  role: z.enum(["OWNER", "ADMIN", "CUSTOMER"]).default("OWNER"),
  isActive: z.boolean().default(true),
});

const patchUserSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(2).max(100).optional(),
  email: z.string().trim().email().optional(),
  isActive: z.boolean().optional(),
  role: z.enum(["OWNER", "ADMIN", "CUSTOMER"]).optional(),
  password: z.string().min(6).max(100).optional(),
});

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  const users = await listAdminUsers();
  return NextResponse.json({ users });
}

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  const body = await request.json().catch(() => null);
  const parsed = createUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid user data" }, { status: 400 });
  }

  const user = await createAdminUser(parsed.data);
  return NextResponse.json({ user }, { status: 201 });
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  const body = await request.json().catch(() => null);
  const parsed = patchUserSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const { id, ...patch } = parsed.data;
  const updated = await updateAdminUser(id, patch);
  return NextResponse.json({ user: updated });
}

export async function DELETE(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "User id is required" }, { status: 400 });
  if (id === session.userId) {
    return NextResponse.json({ error: "Cannot delete currently signed-in admin" }, { status: 400 });
  }

  const deleted = await deleteAdminUser(id);
  return NextResponse.json({ deleted });
}

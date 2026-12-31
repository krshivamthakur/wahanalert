import { NextResponse } from "next/server";
import { getAdminOverview, requireAdminSession } from "@/features/admin/store";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const overview = await getAdminOverview();
  return NextResponse.json(overview);
}

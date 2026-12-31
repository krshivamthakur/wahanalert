import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth/session";
import { createQRSchema } from "@/lib/validations/qr";
import { createManagedQRCode, listQRCodes } from "@/features/qr/store";

export async function GET() {
  const session = await getCurrentSession();
  const qrCodes = await listQRCodes(
    session && session.role !== "ADMIN" ? session.userId : undefined
  );
  return NextResponse.json({ qrCodes });
}

export async function POST(request: Request) {
  const session = await getCurrentSession();
  const body = await request.json().catch(() => null);
  const parsed = createQRSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid QR payload" }, { status: 400 });
  }

  const created = await createManagedQRCode({
    userId: session?.userId,
    category: parsed.data.category,
    displayName: parsed.data.displayName,
    subtitle: parsed.data.subtitle,
    allowMessages: parsed.data.allowMessages,
    allowCalls: parsed.data.allowCalls,
  });

  return NextResponse.json({ qr: created }, { status: 201 });
}

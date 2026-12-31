import { NextResponse } from "next/server";
import { getPublicQRByToken } from "@/features/qr/store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const qr = await getPublicQRByToken(code);

  if (!qr) {
    return NextResponse.json({ error: "QR not found" }, { status: 404 });
  }

  return NextResponse.json({
    qr: {
      token: qr.token,
      category: qr.category,
      displayName: qr.displayName,
      subtitle: qr.subtitle,
      allowCalls: qr.allowCalls,
      allowMessages: qr.allowMessages,
    },
  });
}

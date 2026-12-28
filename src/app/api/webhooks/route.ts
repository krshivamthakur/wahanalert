import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const signature = request.headers.get("x-webhook-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing webhook signature" }, { status: 401 });
  }

  return NextResponse.json({ received: true });
}

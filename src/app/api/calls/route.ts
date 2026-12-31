import { NextResponse } from "next/server";
import { z } from "zod";
import { createCallRecord, listCalls } from "@/features/calling/store";

const createCallSchema = z.object({
  callerName: z.string().trim().min(1).max(80).default("Visitor"),
  receiverName: z.string().trim().min(1).max(80).default("Owner"),
  qrToken: z.string().trim().optional(),
  callType: z.enum(["audio", "video"]).default("audio"),
});

export async function GET() {
  return NextResponse.json({ calls: listCalls() });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = createCallSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid call request" }, { status: 400 });
  }

  const call = createCallRecord(parsed.data);
  return NextResponse.json({ call }, { status: 201 });
}

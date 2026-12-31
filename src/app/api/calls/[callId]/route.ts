import { NextResponse } from "next/server";
import { z } from "zod";
import { getCallById, updateCallRecord } from "@/features/calling/store";

const patchCallSchema = z.object({
  status: z
    .enum(["ringing", "accepted", "rejected", "missed", "ended", "cancelled"])
    .optional(),
  duration: z.number().int().min(0).optional(),
  sdpOffer: z.any().optional(),
  sdpAnswer: z.any().optional(),
  iceCandidate: z
    .object({
      sender: z.string(),
      candidate: z.any(),
    })
    .optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ callId: string }> }
) {
  const { callId } = await context.params;
  const call = getCallById(callId);
  if (!call) return NextResponse.json({ error: "Call not found" }, { status: 404 });
  return NextResponse.json({ call });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ callId: string }> }
) {
  const { callId } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = patchCallSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid call update" }, { status: 400 });
  }

  const updated = updateCallRecord(callId, parsed.data);
  if (!updated) return NextResponse.json({ error: "Call not found" }, { status: 404 });
  return NextResponse.json({ call: updated });
}

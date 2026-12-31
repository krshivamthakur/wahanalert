import { NextResponse } from "next/server";
import { DEMO_FLEET_VEHICLES } from "@/features/qr/demo-data";

export async function GET() {
  return NextResponse.json({ vehicles: DEMO_FLEET_VEHICLES });
}

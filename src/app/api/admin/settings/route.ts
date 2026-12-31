import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminSession } from "@/features/admin/store";
import {
  getProjectSettings,
  resetProjectSettings,
  updateProjectSettings,
} from "@/features/admin/settings-store";

const patchSettingsSchema = z.object({
  reset: z.boolean().optional(),
  siteName: z.string().trim().min(2).max(80).optional(),
  tagline: z.string().trim().min(2).max(160).optional(),
  logoUrl: z.string().trim().max(500000).optional(),
  faviconUrl: z.string().trim().max(500).optional(),
  brandColor: z.string().trim().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  footerText: z.string().trim().max(240).optional(),
  supportEmail: z.string().trim().email().optional(),
  supportPhone: z.string().trim().min(6).max(30).optional(),
  pilotCity: z.string().trim().min(2).max(80).optional(),
  enableWebRTCCalling: z.boolean().optional(),
  enableMaskedCallback: z.boolean().optional(),
  defaultAllowCalls: z.boolean().optional(),
  defaultAllowMessages: z.boolean().optional(),
  allowPublicRegistrations: z.boolean().optional(),
  maintenanceMode: z.boolean().optional(),
  showSocietyBanner: z.boolean().optional(),
  showNfcSection: z.boolean().optional(),
  lowRadiusKm: z.number().min(1).max(50).optional(),
  mediumRadiusKm: z.number().min(1).max(50).optional(),
  highRadiusKm: z.number().min(1).max(50).optional(),
  criticalRadiusKm: z.number().min(1).max(100).optional(),
  pushEnabled: z.boolean().optional(),
  emailEnabled: z.boolean().optional(),
  smsEnabled: z.boolean().optional(),
  whatsappEnabled: z.boolean().optional(),
});

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  return NextResponse.json({ settings: getProjectSettings() });
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = patchSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid settings payload" }, { status: 400 });
  }

  if (parsed.data.reset) {
    return NextResponse.json({ settings: resetProjectSettings() });
  }

  const { reset: _unused, ...patch } = parsed.data;
  void _unused;
  const settings = updateProjectSettings(patch);
  return NextResponse.json({ settings });
}

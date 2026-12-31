import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getProjectSettings,
  resetProjectSettings,
  updateProjectSettings,
} from "@/features/admin/settings-store";

const updatePublicSettingsSchema = z.object({
  reset: z.boolean().optional(),
  siteName: z.string().trim().min(2).max(80).optional(),
  tagline: z.string().trim().min(2).max(160).optional(),
  logoUrl: z.string().trim().max(500000).optional(),
  brandColor: z.string().trim().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  footerText: z.string().trim().max(240).optional(),
  supportEmail: z.string().trim().email().optional(),
  supportPhone: z.string().trim().min(6).max(30).optional(),
  pilotCity: z.string().trim().min(2).max(80).optional(),
  enableWebRTCCalling: z.boolean().optional(),
  enableMaskedCallback: z.boolean().optional(),
  showSocietyBanner: z.boolean().optional(),
  showNfcSection: z.boolean().optional(),
});

export async function GET() {
  const s = getProjectSettings();
  return NextResponse.json({
    siteName: s.siteName,
    tagline: s.tagline,
    logoUrl: s.logoUrl,
    brandColor: s.brandColor,
    footerText: s.footerText,
    supportEmail: s.supportEmail,
    supportPhone: s.supportPhone,
    pilotCity: s.pilotCity,
    enableWebRTCCalling: s.enableWebRTCCalling,
    enableMaskedCallback: s.enableMaskedCallback,
    showSocietyBanner: s.showSocietyBanner,
    showNfcSection: s.showNfcSection,
    maintenanceMode: s.maintenanceMode,
  });
}

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = updatePublicSettingsSchema.safeParse(body);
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

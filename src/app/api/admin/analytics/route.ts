import { NextResponse } from "next/server";
import { createClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { PATNA_PREVIEW_ALERTS } from "@/features/alerts/queries";

export async function GET() {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({
      totalAlerts: PATNA_PREVIEW_ALERTS.length,
      verifiedAlerts: PATNA_PREVIEW_ALERTS.filter((a) => a.status === "verified").length,
      inProgressAlerts: PATNA_PREVIEW_ALERTS.filter((a) => a.status === "in_progress").length,
      preview: true,
    });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || !["admin", "moderator"].includes(profile.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { count: totalAlerts } = await supabase
    .from("alerts")
    .select("id", { count: "exact", head: true });

  return NextResponse.json({
    totalAlerts: totalAlerts ?? 0,
  });
}

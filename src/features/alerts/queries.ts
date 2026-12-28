import { INITIAL_CATEGORIES } from "@/lib/constants/categories";
import { isSupabaseServerConfigured, createClient } from "@/lib/supabase/server";
import type { AlertWithCategory } from "@/types/alert";

export const PATNA_PREVIEW_ALERTS: AlertWithCategory[] = [
  {
    id: "00000000-0000-0000-0000-000000000101",
    reference_code: "WA-PAT101",
    user_id: "00000000-0000-0000-0000-000000000001",
    category_id: "cat-road-accident",
    report_type: "emergency",
    title: "Two-wheeler collision near Bailey Road Flyover",
    description:
      "Traffic moving slowly on the eastbound lane near Bailey Road flyover ramp. Emergency helpline 112 has been contacted by bystanders.",
    latitude: 25.6093,
    longitude: 85.1065,
    location: "Bailey Road Flyover, Sheikhpura, Patna",
    city: "Patna",
    severity: "high",
    status: "verified",
    is_verified: true,
    vehicle_details: null,
    incident_at: new Date(Date.now() - 25 * 60000).toISOString(),
    expires_at: null,
    rejection_reason: null,
    confirmation_count: 7,
    created_at: new Date(Date.now() - 25 * 60000).toISOString(),
    updated_at: new Date(Date.now() - 10 * 60000).toISOString(),
    category: INITIAL_CATEGORIES[0],
  },
  {
    id: "00000000-0000-0000-0000-000000000102",
    reference_code: "WA-PAT102",
    user_id: "00000000-0000-0000-0000-000000000001",
    category_id: "cat-waterlogging",
    report_type: "civic",
    title: "Heavy waterlogging on Kankarbagh Main Road",
    description:
      "Standing water (~1.5 ft) near Kendriya Vidyalaya turn. Small vehicles are advised to use alternate routes.",
    latitude: 25.5998,
    longitude: 85.1614,
    location: "Kankarbagh Main Road, Patna",
    city: "Patna",
    severity: "medium",
    status: "in_progress",
    is_verified: true,
    vehicle_details: null,
    incident_at: new Date(Date.now() - 2 * 3600000).toISOString(),
    expires_at: null,
    rejection_reason: null,
    confirmation_count: 14,
    created_at: new Date(Date.now() - 2 * 3600000).toISOString(),
    updated_at: new Date(Date.now() - 40 * 60000).toISOString(),
    category: INITIAL_CATEGORIES[8],
  },
  {
    id: "00000000-0000-0000-0000-000000000103",
    reference_code: "WA-PAT103",
    user_id: "00000000-0000-0000-0000-000000000001",
    category_id: "cat-road-damage",
    report_type: "civic",
    title: "Deep pothole near Boring Road Crossing",
    description:
      "Unmarked pothole in the middle lane causing sudden braking for two-wheelers, especially after dusk.",
    latitude: 25.6152,
    longitude: 85.1157,
    location: "Boring Road Crossing, Patna",
    city: "Patna",
    severity: "medium",
    status: "verified",
    is_verified: true,
    vehicle_details: null,
    incident_at: new Date(Date.now() - 5 * 3600000).toISOString(),
    expires_at: null,
    rejection_reason: null,
    confirmation_count: 9,
    created_at: new Date(Date.now() - 5 * 3600000).toISOString(),
    updated_at: new Date(Date.now() - 3 * 3600000).toISOString(),
    category: INITIAL_CATEGORIES[7],
  },
  {
    id: "00000000-0000-0000-0000-000000000104",
    reference_code: "WA-PAT104",
    user_id: "00000000-0000-0000-0000-000000000001",
    category_id: "cat-traffic-signal",
    report_type: "civic",
    title: "Traffic signal inactive at Dakbungalow Chauraha",
    description:
      "Main signal pole facing Fraser Road is blinking amber/off, causing peak-hour congestion.",
    latitude: 25.6102,
    longitude: 85.1388,
    location: "Dakbungalow Chauraha, Patna",
    city: "Patna",
    severity: "high",
    status: "verified",
    is_verified: true,
    vehicle_details: null,
    incident_at: new Date(Date.now() - 90 * 60000).toISOString(),
    expires_at: null,
    rejection_reason: null,
    confirmation_count: 11,
    created_at: new Date(Date.now() - 90 * 60000).toISOString(),
    updated_at: new Date(Date.now() - 45 * 60000).toISOString(),
    category: INITIAL_CATEGORIES[9],
  },
];

export async function getPublicAlerts(): Promise<{
  alerts: AlertWithCategory[];
  isPreviewData: boolean;
}> {
  if (!isSupabaseServerConfigured()) {
    return { alerts: PATNA_PREVIEW_ALERTS, isPreviewData: true };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("alerts")
      .select(
        "*, category:alert_categories(id, slug, name, icon_name, color_hex)"
      )
      .in("status", ["verified", "in_progress", "resolved"])
      .order("created_at", { ascending: false })
      .limit(50);

    if (error || !data) {
      return { alerts: PATNA_PREVIEW_ALERTS, isPreviewData: true };
    }

    return { alerts: data as AlertWithCategory[], isPreviewData: false };
  } catch {
    return { alerts: PATNA_PREVIEW_ALERTS, isPreviewData: true };
  }
}

export async function getPublicAlertById(id: string): Promise<{
  alert: AlertWithCategory | null;
  isPreviewData: boolean;
}> {
  if (!isSupabaseServerConfigured()) {
    const match = PATNA_PREVIEW_ALERTS.find((a) => a.id === id) ?? null;
    return { alert: match, isPreviewData: true };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("alerts")
      .select(
        "*, category:alert_categories(id, slug, name, icon_name, color_hex)"
      )
      .eq("id", id)
      .single();

    if (error || !data) {
      const match = PATNA_PREVIEW_ALERTS.find((a) => a.id === id) ?? null;
      return { alert: match, isPreviewData: Boolean(match) };
    }

    return { alert: data as AlertWithCategory, isPreviewData: false };
  } catch {
    return { alert: null, isPreviewData: false };
  }
}

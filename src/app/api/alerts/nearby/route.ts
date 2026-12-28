import { NextResponse } from "next/server";
import { createClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { PATNA_PREVIEW_ALERTS } from "@/features/alerts/queries";
import { haversineDistanceMeters } from "@/lib/utils/geo";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const lat = Number(url.searchParams.get("lat") ?? "25.5941");
  const lng = Number(url.searchParams.get("lng") ?? "85.1376");
  const radius = Math.min(Math.max(Number(url.searchParams.get("radius") ?? "5000"), 500), 50000);

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
  }

  if (!isSupabaseServerConfigured()) {
    const nearby = PATNA_PREVIEW_ALERTS.map((a) => ({
      ...a,
      distance_meters: haversineDistanceMeters(lat, lng, a.latitude, a.longitude),
    }))
      .filter((a) => a.distance_meters <= radius)
      .sort((a, b) => a.distance_meters - b.distance_meters);

    return NextResponse.json({ alerts: nearby, preview: true });
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_nearby_alerts", {
    p_lat: lat,
    p_lng: lng,
    p_radius_meters: radius,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ alerts: data ?? [] });
}

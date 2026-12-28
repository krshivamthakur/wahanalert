// Supabase Edge Function: nearby-alerts
// Queries verified/active alerts within a given radius using PostGIS RPC.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req: Request) => {
  try {
    const url = new URL(req.url);
    const lat = Number(url.searchParams.get("lat") ?? "25.5941");
    const lng = Number(url.searchParams.get("lng") ?? "85.1376");
    const radius = Number(url.searchParams.get("radius") ?? "5000");

    if (Number.isNaN(lat) || Number.isNaN(lng) || Number.isNaN(radius)) {
      return new Response(JSON.stringify({ error: "Invalid coordinates or radius" }), { status: 400 });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    const { data, error } = await supabase.rpc("get_nearby_alerts", {
      p_lat: lat,
      p_lng: lng,
      p_radius_meters: Math.min(Math.max(radius, 500), 50000),
    });

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ alerts: data ?? [] }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});

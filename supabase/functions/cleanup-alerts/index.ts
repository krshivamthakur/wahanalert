// Supabase Edge Function: cleanup-alerts
// Marks stale/expired active alerts as expired.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async () => {
  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from("alerts")
      .update({ status: "expired" })
      .in("status", ["verified", "in_progress"])
      .lt("expires_at", nowIso)
      .select("id");

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ expiredCount: data?.length ?? 0 }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});

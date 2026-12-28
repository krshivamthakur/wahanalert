// Supabase Edge Function: send-notification
// Dispatches in-app notifications (and optional Web Push / FCM hooks) for verified alerts.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SEVERITY_RADIUS_KM: Record<string, number> = {
  low: 1,
  medium: 3,
  high: 5,
  critical: 10,
};

Deno.serve(async (req: Request) => {
  try {
    const { alertId } = await req.json();
    if (!alertId) {
      return new Response(JSON.stringify({ error: "alertId is required" }), { status: 400 });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { data: alert, error: alertError } = await supabase
      .from("alerts")
      .select("id, title, severity, status, location, latitude, longitude, user_id")
      .eq("id", alertId)
      .single();

    if (alertError || !alert) {
      return new Response(JSON.stringify({ error: "Alert not found" }), { status: 404 });
    }

    if (alert.status !== "verified") {
      return new Response(JSON.stringify({ skipped: true, reason: "Alert is not verified" }), { status: 200 });
    }

    const radiusKm = SEVERITY_RADIUS_KM[alert.severity] ?? 3;

    const { data: recipients } = await supabase
      .from("profiles")
      .select("id")
      .eq("notifications_enabled", true)
      .neq("id", alert.user_id)
      .gte("notification_radius_km", radiusKm);

    if (recipients && recipients.length > 0) {
      const notifications = recipients.map((r: { id: string }) => ({
        user_id: r.id,
        alert_id: alert.id,
        title: `Verified ${alert.severity.toUpperCase()} Alert Nearby`,
        body: `${alert.title} — ${alert.location}`,
        type: "nearby_alert",
      }));

      await supabase.from("notifications").insert(notifications);
    }

    return new Response(JSON.stringify({ ok: true, notified: recipients?.length ?? 0 }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});

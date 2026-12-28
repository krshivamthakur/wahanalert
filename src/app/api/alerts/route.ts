import { NextResponse } from "next/server";
import { createAlertSchema } from "@/lib/validations/alert";
import { createClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { PATNA_PREVIEW_ALERTS } from "@/features/alerts/queries";

export async function GET() {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ alerts: PATNA_PREVIEW_ALERTS, preview: true });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("alerts")
    .select("*, category:alert_categories(id, slug, name, icon_name, color_hex)")
    .in("status", ["verified", "in_progress", "resolved"])
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ alerts: data ?? [] });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createAlertSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (!isSupabaseServerConfigured()) {
      return NextResponse.json(
        {
          error:
            "Supabase is not configured in .env.local. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to persist alerts.",
        },
        { status: 503 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const input = parsed.data;
    const { data, error } = await supabase
      .from("alerts")
      .insert({
        user_id: user.id,
        category_id: input.categoryId,
        report_type: input.reportType,
        title: input.title,
        description: input.description,
        latitude: input.latitude,
        longitude: input.longitude,
        location: input.location,
        city: input.city,
        severity: input.severity,
        vehicle_details: input.vehicleDetails || null,
        status: "pending",
        is_verified: false,
      })
      .select("id, reference_code, status")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      {
        id: data.id,
        referenceCode: data.reference_code,
        status: data.status,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}

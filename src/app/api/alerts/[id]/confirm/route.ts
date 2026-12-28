import { NextResponse } from "next/server";
import { createClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json(
      { error: "Connect Supabase in .env.local to confirm incidents." },
      { status: 503 }
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Sign in to confirm incidents." }, { status: 401 });
  }

  const { error } = await supabase
    .from("alert_confirmations")
    .insert({ alert_id: id, user_id: user.id });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ confirmed: true }, { status: 201 });
}

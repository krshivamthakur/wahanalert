"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured()) {
      setStatus("Supabase is not configured in .env.local.");
      return;
    }
    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    setStatus(error ? error.message : "Password reset email sent if the account exists.");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md space-y-4 p-7">
        <h1 className="text-xl font-bold text-slate-900">Reset Password</h1>
        <form onSubmit={handleReset} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white"
          >
            Send Reset Link
          </button>
        </form>
        {status && <p className="text-xs text-slate-600">{status}</p>}
        <Link href="/login" className="block text-center text-xs text-red-600 hover:underline">
          Back to Sign In
        </Link>
      </Card>
    </div>
  );
}

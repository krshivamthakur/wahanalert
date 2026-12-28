import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function VerifyOtpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md space-y-4 p-7 text-center">
        <h1 className="text-xl font-bold text-slate-900">Verify OTP</h1>
        <p className="text-sm text-slate-600">
          Enter the 6-digit verification code sent to your registered phone or email to complete account verification.
        </p>
        <input
          type="text"
          maxLength={6}
          placeholder="6-digit OTP"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-center font-mono text-lg tracking-widest"
        />
        <Link
          href="/dashboard"
          className="block w-full rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
        >
          Verify & Continue
        </Link>
      </Card>
    </div>
  );
}

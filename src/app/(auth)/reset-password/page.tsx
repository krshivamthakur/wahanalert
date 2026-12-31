import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md space-y-4 p-7">
        <h1 className="text-xl font-bold text-slate-900">Set New Password</h1>
        <input
          type="password"
          placeholder="New password (min 8 chars)"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <Link
          href="/login"
          className="block w-full rounded-lg bg-red-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-red-700"
        >
          Update Password
        </Link>
      </Card>
    </div>
  );
}

import { Suspense } from "react";
import { CallScreen } from "@/components/calling/CallScreen";

async function CallScreenLoader({
  params,
}: {
  params: Promise<{ callId: string }>;
}) {
  const { callId } = await params;
  return <CallScreen callId={callId} />;
}

export default function CallPage({
  params,
}: {
  params: Promise<{ callId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-sm text-slate-400">
          Connecting WebRTC call…
        </div>
      }
    >
      <CallScreenLoader params={params} />
    </Suspense>
  );
}

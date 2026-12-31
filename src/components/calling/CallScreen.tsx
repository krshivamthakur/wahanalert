"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Phone, Video, ShieldCheck, User } from "lucide-react";
import { CallControls } from "./CallControls";
import { useCallStore } from "@/store/callStore";
import {
  createPeerConnection,
  getLocalMediaStream,
  stopMediaStream,
} from "@/lib/webrtc/peerConnection";
import type { CallRecordItem } from "@/features/calling/store";

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function CallScreen({ callId }: { callId: string }) {
  const router = useRouter();
  const [call, setCall] = useState<CallRecordItem | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);

  const {
    status,
    isMuted,
    isCameraOff,
    durationSeconds,
    setCall: setStoreCall,
    toggleMute,
    toggleCamera,
    incrementDuration,
    resetCall,
  } = useCallStore();

  useEffect(() => {
    let ignore = false;
    async function init() {
      const res = await fetch(`/api/calls/${encodeURIComponent(callId)}`);
      if (!res.ok || ignore) return;
      const j = await res.json();
      const loaded: CallRecordItem = j.call;
      if (ignore) return;
      setCall(loaded);
      setStoreCall({
        callId: loaded.id,
        callType: loaded.callType,
        status: loaded.status,
        peerName: loaded.receiverName,
      });

      try {
        const stream = await getLocalMediaStream(loaded.callType);
        if (ignore) {
          stopMediaStream(stream);
          return;
        }
        localStreamRef.current = stream;
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }

        const pc = createPeerConnection(
          (candidate) => {
            void fetch(`/api/calls/${encodeURIComponent(callId)}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                iceCandidate: { sender: "local", candidate },
              }),
            });
          },
          (remoteStream) => {
            if (remoteVideoRef.current) {
              remoteVideoRef.current.srcObject = remoteStream;
            }
          }
        );
        pcRef.current = pc;
        stream.getTracks().forEach((track) => pc.addTrack(track, stream));

        if (!loaded.sdpOffer) {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          await fetch(`/api/calls/${encodeURIComponent(callId)}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sdpOffer: offer }),
          });
        }
      } catch (err) {
        setPermissionError(
          err instanceof Error
            ? err.message
            : "Microphone/camera permission denied."
        );
      }
    }
    void init();

    return () => {
      ignore = true;
      stopMediaStream(localStreamRef.current);
      pcRef.current?.close();
      resetCall();
    };
  }, [callId, resetCall, setStoreCall]);

  // Poll call status while ringing/active
  useEffect(() => {
    const timer = setInterval(async () => {
      const res = await fetch(`/api/calls/${encodeURIComponent(callId)}`);
      if (!res.ok) return;
      const j = await res.json();
      if (j.call) {
        setCall(j.call);
        setStoreCall({ status: j.call.status });
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [callId, setStoreCall]);

  // Call duration timer when accepted
  useEffect(() => {
    if (status !== "accepted") return;
    const interval = setInterval(() => {
      incrementDuration();
    }, 1000);
    return () => clearInterval(interval);
  }, [status, incrementDuration]);

  function handleToggleMute() {
    const stream = localStreamRef.current;
    if (stream) {
      stream.getAudioTracks().forEach((t) => {
        t.enabled = isMuted;
      });
    }
    toggleMute();
  }

  function handleToggleCamera() {
    const stream = localStreamRef.current;
    if (stream) {
      stream.getVideoTracks().forEach((t) => {
        t.enabled = isCameraOff;
      });
    }
    toggleCamera();
  }

  async function handleAcceptDemo() {
    await fetch(`/api/calls/${encodeURIComponent(callId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "accepted" }),
    });
    setStoreCall({ status: "accepted" });
  }

  async function handleEndCall() {
    stopMediaStream(localStreamRef.current);
    pcRef.current?.close();
    await fetch(`/api/calls/${encodeURIComponent(callId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "ended", duration: durationSeconds }),
    });
    router.push("/dashboard/calls");
  }

  const callType = call?.callType ?? "audio";

  return (
    <div className="flex min-h-screen flex-col justify-between bg-slate-950 p-6 text-white">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-emerald-400">
          <ShieldCheck className="h-4 w-4" /> End-to-End Encrypted WebRTC
        </span>
        <span className="inline-flex items-center gap-1 uppercase">
          {callType === "video" ? <Video className="h-3.5 w-3.5" /> : <Phone className="h-3.5 w-3.5" />}
          {callType} call
        </span>
      </div>

      <div className="mx-auto my-auto flex w-full max-w-2xl flex-col items-center gap-5 text-center">
        {callType === "video" ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="h-full w-full object-cover"
            />
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              className="absolute bottom-3 right-3 h-28 w-40 rounded-xl border border-white/20 bg-slate-800 object-cover shadow-lg"
            />
          </div>
        ) : (
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-red-600/20 ring-4 ring-red-500/30">
            <User className="h-12 w-12 text-red-400" />
          </div>
        )}

        <div>
          <h1 className="text-2xl font-bold">{call?.receiverName ?? "Connecting..."}</h1>
          <p className="mt-1 text-sm text-slate-300">
            {status === "accepted"
              ? `Connected · ${formatDuration(durationSeconds)}`
              : status === "ringing"
              ? "Ringing…"
              : `Call ${status}`}
          </p>
          {permissionError && (
            <p className="mt-2 rounded-lg bg-amber-500/10 px-3 py-1.5 text-xs text-amber-300">
              {permissionError}
            </p>
          )}
        </div>

        {status === "ringing" && (
          <button
            type="button"
            onClick={handleAcceptDemo}
            className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
          >
            Simulate Receiver Accept
          </button>
        )}
      </div>

      <div className="pb-4">
        <CallControls
          callType={callType}
          isMuted={isMuted}
          isCameraOff={isCameraOff}
          onToggleMute={handleToggleMute}
          onToggleCamera={handleToggleCamera}
          onEndCall={handleEndCall}
        />
      </div>
    </div>
  );
}

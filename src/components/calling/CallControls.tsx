"use client";

import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";

interface CallControlsProps {
  callType: "audio" | "video";
  isMuted: boolean;
  isCameraOff: boolean;
  onToggleMute: () => void;
  onToggleCamera: () => void;
  onEndCall: () => void;
}

export function CallControls({
  callType,
  isMuted,
  isCameraOff,
  onToggleMute,
  onToggleCamera,
  onEndCall,
}: CallControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? "Unmute microphone" : "Mute microphone"}
        className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
          isMuted
            ? "border-amber-400 bg-amber-500/20 text-amber-300"
            : "border-white/20 bg-white/10 text-white hover:bg-white/20"
        }`}
      >
        {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
      </button>

      {callType === "video" && (
        <button
          type="button"
          onClick={onToggleCamera}
          aria-label={isCameraOff ? "Turn camera on" : "Turn camera off"}
          className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
            isCameraOff
              ? "border-amber-400 bg-amber-500/20 text-amber-300"
              : "border-white/20 bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          {isCameraOff ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
        </button>
      )}

      <button
        type="button"
        onClick={onEndCall}
        aria-label="End call"
        className="flex h-12 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-red-600/30 transition hover:bg-red-500"
      >
        <PhoneOff className="h-5 w-5" />
      </button>
    </div>
  );
}

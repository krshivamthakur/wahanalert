import { create } from "zustand";

export type CallType = "audio" | "video";
export type CallStatus =
  | "idle"
  | "ringing"
  | "accepted"
  | "rejected"
  | "missed"
  | "ended"
  | "cancelled";

interface CallState {
  callId: string | null;
  callType: CallType;
  status: CallStatus;
  peerName: string;
  isMuted: boolean;
  isCameraOff: boolean;
  durationSeconds: number;
  setCall: (partial: Partial<CallState>) => void;
  toggleMute: () => void;
  toggleCamera: () => void;
  incrementDuration: () => void;
  resetCall: () => void;
}

export const useCallStore = create<CallState>((set) => ({
  callId: null,
  callType: "audio",
  status: "idle",
  peerName: "Owner",
  isMuted: false,
  isCameraOff: false,
  durationSeconds: 0,
  setCall: (partial) => set((state) => ({ ...state, ...partial })),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  toggleCamera: () => set((state) => ({ isCameraOff: !state.isCameraOff })),
  incrementDuration: () =>
    set((state) => ({ durationSeconds: state.durationSeconds + 1 })),
  resetCall: () =>
    set({
      callId: null,
      callType: "audio",
      status: "idle",
      peerName: "Owner",
      isMuted: false,
      isCameraOff: false,
      durationSeconds: 0,
    }),
}));

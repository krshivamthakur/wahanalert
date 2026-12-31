import crypto from "node:crypto";
import type { CallStatus, CallType } from "@/store/callStore";

export interface CallRecordItem {
  id: string;
  callerName: string;
  receiverName: string;
  qrToken?: string;
  callType: CallType;
  status: CallStatus;
  sdpOffer?: RTCSessionDescriptionInit | null;
  sdpAnswer?: RTCSessionDescriptionInit | null;
  iceCandidates: { sender: string; candidate: RTCIceCandidateInit }[];
  startedAt: string;
  answeredAt?: string | null;
  endedAt?: string | null;
  duration: number;
}

const globalCallStore = globalThis as unknown as {
  __wahanalertCalls?: CallRecordItem[];
};

function getCallStore(): CallRecordItem[] {
  if (!globalCallStore.__wahanalertCalls) {
    globalCallStore.__wahanalertCalls = [
      {
        id: "call-demo-1",
        callerName: "Commuter (QR Scan)",
        receiverName: "BR-01-AB-1234 Owner",
        qrToken: "WA-VEH-DEMO01",
        callType: "audio",
        status: "ended",
        iceCandidates: [],
        startedAt: "2026-12-31T06:15:00.000Z",
        answeredAt: "2026-12-31T06:15:08.000Z",
        endedAt: "2026-12-31T06:16:30.000Z",
        duration: 82,
      },
    ];
  }
  return globalCallStore.__wahanalertCalls;
}

export function listCalls(): CallRecordItem[] {
  return getCallStore();
}

export function getCallById(id: string): CallRecordItem | null {
  return getCallStore().find((c) => c.id === id) ?? null;
}

export function createCallRecord(input: {
  callerName: string;
  receiverName: string;
  qrToken?: string;
  callType: CallType;
  sdpOffer?: RTCSessionDescriptionInit;
}): CallRecordItem {
  const store = getCallStore();
  const item: CallRecordItem = {
    id: `call-${crypto.randomBytes(4).toString("hex")}`,
    callerName: input.callerName,
    receiverName: input.receiverName,
    qrToken: input.qrToken,
    callType: input.callType,
    status: "ringing",
    sdpOffer: input.sdpOffer ?? null,
    sdpAnswer: null,
    iceCandidates: [],
    startedAt: new Date().toISOString(),
    duration: 0,
  };
  store.unshift(item);
  return item;
}

export function updateCallRecord(
  id: string,
  patch: {
    status?: CallStatus;
    sdpOffer?: RTCSessionDescriptionInit;
    sdpAnswer?: RTCSessionDescriptionInit;
    iceCandidate?: { sender: string; candidate: RTCIceCandidateInit };
    duration?: number;
  }
): CallRecordItem | null {
  const store = getCallStore();
  const idx = store.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const current = store[idx];
  const updated: CallRecordItem = {
    ...current,
    status: patch.status ?? current.status,
    sdpOffer: patch.sdpOffer ?? current.sdpOffer,
    sdpAnswer: patch.sdpAnswer ?? current.sdpAnswer,
    duration: patch.duration ?? current.duration,
    answeredAt:
      patch.status === "accepted" && !current.answeredAt
        ? new Date().toISOString()
        : current.answeredAt,
    endedAt:
      patch.status && ["ended", "rejected", "cancelled", "missed"].includes(patch.status)
        ? new Date().toISOString()
        : current.endedAt,
    iceCandidates: patch.iceCandidate
      ? [...current.iceCandidates, patch.iceCandidate]
      : current.iceCandidates,
  };
  store[idx] = updated;
  return updated;
}

import { getRtcConfiguration } from "./configuration";

export async function getLocalMediaStream(callType: "audio" | "video"): Promise<MediaStream> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    throw new Error("Media devices are not supported in this browser or context.");
  }

  return navigator.mediaDevices.getUserMedia({
    audio: true,
    video: callType === "video",
  });
}

export function createPeerConnection(
  onIceCandidate: (candidate: RTCIceCandidateInit) => void,
  onRemoteStream: (stream: MediaStream) => void
): RTCPeerConnection {
  const pc = new RTCPeerConnection(getRtcConfiguration());

  pc.onicecandidate = (event) => {
    if (event.candidate) {
      onIceCandidate(event.candidate.toJSON());
    }
  };

  pc.ontrack = (event) => {
    const [stream] = event.streams;
    if (stream) {
      onRemoteStream(stream);
    }
  };

  return pc;
}

export function stopMediaStream(stream: MediaStream | null) {
  if (!stream) return;
  stream.getTracks().forEach((track) => track.stop());
}

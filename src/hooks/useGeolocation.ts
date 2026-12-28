"use client";

import { useState, useCallback } from "react";
import { PATNA_CENTER } from "@/lib/constants/alerts";

interface GeoState {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  status: "idle" | "requesting" | "granted" | "denied" | "unavailable";
  error: string | null;
}

export function useGeolocation() {
  const [geo, setGeo] = useState<GeoState>({
    latitude: PATNA_CENTER.lat,
    longitude: PATNA_CENTER.lng,
    accuracy: null,
    status: "idle",
    error: null,
  });

  const requestLocation = useCallback(() => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setGeo((prev) => ({
        ...prev,
        status: "unavailable",
        error: "Geolocation is not supported by your browser.",
      }));
      return;
    }

    setGeo((prev) => ({ ...prev, status: "requesting", error: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeo({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          status: "granted",
          error: null,
        });
      },
      (err) => {
        setGeo((prev) => ({
          ...prev,
          status: "denied",
          error: err.message || "Location permission was denied.",
        }));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  const setManualCoords = useCallback((latitude: number, longitude: number) => {
    setGeo((prev) => ({
      ...prev,
      latitude,
      longitude,
      accuracy: null,
      error: null,
    }));
  }, []);

  return { ...geo, requestLocation, setManualCoords };
}

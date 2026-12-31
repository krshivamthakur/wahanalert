"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { DemoFleetVehicle } from "@/features/qr/demo-data";

interface FleetMapProps {
  vehicles: DemoFleetVehicle[];
  heightClass?: string;
}

export function FleetMap({ vehicles, heightClass = "h-[420px]" }: FleetMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const first = vehicles[0];
    const centerLat = first?.latitude ?? 25.5941;
    const centerLng = first?.longitude ?? 85.1376;

    const map = L.map(container, {
      center: [centerLat, centerLng],
      zoom: 13,
      scrollWheelZoom: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    vehicles.forEach((v) => {
      if (v.routePoints.length > 1) {
        L.polyline(v.routePoints, { color: "#2563eb", weight: 3, opacity: 0.7 }).addTo(map);
      }

      const marker = L.circleMarker([v.latitude, v.longitude], {
        radius: 9,
        color: "#dc2626",
        fillColor: "#dc2626",
        fillOpacity: 0.85,
        weight: 2,
      }).addTo(map);

      marker.bindPopup(`
        <div style="min-width:170px;font-family:sans-serif;">
          <div style="font-weight:700;font-size:13px;color:#0f172a;">${v.registrationNumber}</div>
          <div style="font-size:12px;color:#475569;">${v.makeModel}</div>
          <div style="font-size:12px;color:#334155;margin-top:4px;">Driver: ${v.driverName}</div>
          <div style="font-size:11px;color:#16a34a;font-weight:600;margin-top:2px;">Speed: ${v.speedKmh} km/h · ${v.tripStatus}</div>
        </div>
      `);
    });

    return () => {
      map.remove();
    };
  }, [vehicles]);

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border border-slate-200 shadow-sm ${heightClass}`}
    >
      <div ref={containerRef} className="z-10 h-full w-full" />
    </div>
  );
}

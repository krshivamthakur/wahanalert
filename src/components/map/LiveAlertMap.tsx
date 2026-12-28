"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { PATNA_CENTER } from "@/lib/constants/alerts";
import type { AlertWithCategory } from "@/types/alert";

interface LiveAlertMapProps {
  alerts: AlertWithCategory[];
  centerLat?: number;
  centerLng?: number;
  heightClass?: string;
}

const SEVERITY_COLORS: Record<string, string> = {
  critical: "#dc2626",
  high: "#ea580c",
  medium: "#d97706",
  low: "#2563eb",
};

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function LiveAlertMap({
  alerts,
  centerLat = PATNA_CENTER.lat,
  centerLng = PATNA_CENTER.lng,
  heightClass = "h-[480px]",
}: LiveAlertMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: [centerLat, centerLng],
      zoom: 13,
      scrollWheelZoom: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    alerts.forEach((alert) => {
      const color = SEVERITY_COLORS[alert.severity] ?? "#dc2626";
      const marker = L.circleMarker([alert.latitude, alert.longitude], {
        radius: alert.report_type === "emergency" ? 10 : 8,
        color,
        fillColor: color,
        fillOpacity: 0.8,
        weight: 2,
      }).addTo(map);

      const popupHtml = `
        <div style="min-width:190px;font-family:sans-serif;">
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;margin-bottom:4px;">
            <span>${escapeHtml(alert.report_type)}</span>
            <span>${escapeHtml(alert.severity)}</span>
          </div>
          <div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:2px;">${escapeHtml(alert.title)}</div>
          <div style="font-size:12px;color:#475569;margin-bottom:6px;">${escapeHtml(alert.location)}</div>
          <a href="/alerts/${encodeURIComponent(alert.id)}" style="font-size:12px;font-weight:600;color:#dc2626;text-decoration:none;">
            View alert details →
          </a>
        </div>
      `;
      marker.bindPopup(popupHtml);
    });

    return () => {
      map.remove();
    };
  }, [alerts, centerLat, centerLng]);

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border border-slate-200 shadow-sm ${heightClass}`}
    >
      <div ref={containerRef} className="z-10 h-full w-full" />
    </div>
  );
}

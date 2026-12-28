import type { AlertSeverity, AlertStatus, ReportType } from "@/types/database";

export const REPORT_TYPES: { value: ReportType; label: string; description: string }[] = [
  {
    value: "emergency",
    label: "Emergency Alert",
    description: "Accidents, fire, medical emergencies, or immediate road danger",
  },
  {
    value: "civic",
    label: "Civic Complaint",
    description: "Wrong parking, potholes, waterlogging, broken streetlights, or blockages",
  },
];

export const SEVERITY_CONFIG: Record<
  AlertSeverity,
  { label: string; radiusKm: number; badgeClass: string }
> = {
  low: {
    label: "Low",
    radiusKm: 1,
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
  },
  medium: {
    label: "Medium",
    radiusKm: 3,
    badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
  },
  high: {
    label: "High",
    radiusKm: 5,
    badgeClass: "bg-orange-100 text-orange-900 border-orange-300",
  },
  critical: {
    label: "Critical",
    radiusKm: 10,
    badgeClass: "bg-red-100 text-red-900 border-red-300",
  },
};

export const STATUS_CONFIG: Record<
  AlertStatus,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: "Pending Review",
    badgeClass: "bg-yellow-100 text-yellow-900 border-yellow-300",
  },
  verified: {
    label: "Verified",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
  },
  in_progress: {
    label: "In Progress",
    badgeClass: "bg-blue-100 text-blue-900 border-blue-300",
  },
  resolved: {
    label: "Resolved",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-300",
  },
  rejected: {
    label: "Rejected",
    badgeClass: "bg-rose-100 text-rose-900 border-rose-300",
  },
  expired: {
    label: "Expired",
    badgeClass: "bg-zinc-100 text-zinc-700 border-zinc-300",
  },
};

export const PATNA_CENTER = {
  lat: 25.5941,
  lng: 85.1376,
  city: "Patna, Bihar",
};

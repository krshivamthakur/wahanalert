import type {
  AlertCategory,
  AlertRecord,
  AlertSeverity,
  AlertStatus,
  ReportType,
} from "./database";

export interface AlertWithCategory extends AlertRecord {
  category?: Pick<AlertCategory, "id" | "slug" | "name" | "icon_name" | "color_hex">;
  distance_meters?: number;
}

export interface AlertFilterParams {
  category?: string;
  reportType?: ReportType | "all";
  severity?: AlertSeverity | "all";
  status?: AlertStatus | "all";
  query?: string;
  radiusKm?: number;
}

export interface DashboardStats {
  totalPublicAlerts: number;
  nearbyActiveAlerts: number;
  mySubmittedAlerts: number;
  pendingReports: number;
  verifiedIncidents: number;
  resolvedIncidents: number;
}

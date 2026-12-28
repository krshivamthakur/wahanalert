export type UserRole = "guest" | "user" | "moderator" | "admin" | "authority";
export type ReportType = "emergency" | "civic";
export type AlertSeverity = "low" | "medium" | "high" | "critical";
export type AlertStatus =
  | "pending"
  | "verified"
  | "in_progress"
  | "resolved"
  | "rejected"
  | "expired";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  city: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  notification_radius_km: number;
  notifications_enabled: boolean;
  last_known_lat: number | null;
  last_known_lng: number | null;
  created_at: string;
  updated_at: string;
}

export interface AlertCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  default_report_type: ReportType;
  icon_name: string;
  color_hex: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface AlertRecord {
  id: string;
  reference_code: string;
  user_id: string;
  category_id: string;
  report_type: ReportType;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  location: string;
  city: string;
  severity: AlertSeverity;
  status: AlertStatus;
  is_verified: boolean;
  vehicle_details: string | null;
  incident_at: string;
  expires_at: string | null;
  rejection_reason: string | null;
  confirmation_count: number;
  created_at: string;
  updated_at: string;
}

export interface NotificationRecord {
  id: string;
  user_id: string;
  alert_id: string | null;
  title: string;
  body: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

export interface AuthorityProfile {
  id: string;
  user_id: string;
  organization_name: string;
  department: string;
  city: string;
  contact_email: string | null;
  is_verified: boolean;
  verified_at: string | null;
  created_at: string;
}

import type { ReportType } from "@/types/database";

export interface StaticCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  default_report_type: ReportType;
  icon_name: string;
  color_hex: string;
}

export const INITIAL_CATEGORIES: StaticCategory[] = [
  {
    id: "cat-road-accident",
    slug: "road-accident",
    name: "Road Accident",
    description: "Collision, crash, or vehicle accident",
    default_report_type: "emergency",
    icon_name: "car",
    color_hex: "#dc2626",
  },
  {
    id: "cat-fire-emergency",
    slug: "fire-emergency",
    name: "Fire Emergency",
    description: "Fire or smoke incident",
    default_report_type: "emergency",
    icon_name: "flame",
    color_hex: "#ea580c",
  },
  {
    id: "cat-medical-emergency",
    slug: "medical-emergency",
    name: "Medical Emergency",
    description: "Medical incident requiring urgent help",
    default_report_type: "emergency",
    icon_name: "heart-pulse",
    color_hex: "#e11d48",
  },
  {
    id: "cat-dangerous-driving",
    slug: "dangerous-driving",
    name: "Dangerous Driving",
    description: "Report of an immediate road-safety hazard",
    default_report_type: "emergency",
    icon_name: "alert-octagon",
    color_hex: "#d97706",
  },
  {
    id: "cat-wrong-parking",
    slug: "wrong-parking",
    name: "Wrong Parking",
    description: "Vehicle blocking a road, gate, or entrance",
    default_report_type: "civic",
    icon_name: "ban",
    color_hex: "#2563eb",
  },
  {
    id: "cat-road-blockage",
    slug: "road-blockage",
    name: "Road Blockage",
    description: "Construction, fallen tree, debris, or other obstacle",
    default_report_type: "civic",
    icon_name: "construction",
    color_hex: "#ca8a04",
  },
  {
    id: "cat-vehicle-breakdown",
    slug: "vehicle-breakdown",
    name: "Vehicle Breakdown",
    description: "Vehicle stopped in a hazardous road position",
    default_report_type: "civic",
    icon_name: "wrench",
    color_hex: "#4f46e5",
  },
  {
    id: "cat-road-damage",
    slug: "road-damage",
    name: "Road Damage",
    description: "Pothole, damaged road, or open drain",
    default_report_type: "civic",
    icon_name: "triangle-alert",
    color_hex: "#9333ea",
  },
  {
    id: "cat-waterlogging",
    slug: "waterlogging",
    name: "Waterlogging",
    description: "Flooded road or drainage issue",
    default_report_type: "civic",
    icon_name: "cloud-rain",
    color_hex: "#0284c7",
  },
  {
    id: "cat-traffic-signal",
    slug: "traffic-signal",
    name: "Traffic Signal Not Working",
    description: "Defective or inactive traffic signal",
    default_report_type: "civic",
    icon_name: "traffic-cone",
    color_hex: "#d97706",
  },
  {
    id: "cat-streetlight",
    slug: "streetlight",
    name: "Streetlight Not Working",
    description: "Broken or inactive streetlight",
    default_report_type: "civic",
    icon_name: "lightbulb-off",
    color_hex: "#475569",
  },
  {
    id: "cat-public-safety",
    slug: "public-safety",
    name: "Public Safety",
    description: "Other public-safety issue",
    default_report_type: "civic",
    icon_name: "shield-alert",
    color_hex: "#0f766e",
  },
  {
    id: "cat-other",
    slug: "other",
    name: "Other",
    description: "Issues not covered by the listed categories",
    default_report_type: "civic",
    icon_name: "info",
    color_hex: "#64748b",
  },
];

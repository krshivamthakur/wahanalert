import type { QRCategoryType } from "@/lib/constants/qr";

export interface DemoQRCode {
  id: string;
  token: string;
  category: QRCategoryType;
  displayName: string;
  subtitle: string;
  status: "ACTIVE" | "INACTIVE" | "REVOKED";
  scansCount: number;
  alertsCount: number;
}

export interface DemoVisitorAlert {
  id: string;
  qrToken: string;
  qrDisplayName: string;
  category: QRCategoryType;
  alertType: string;
  visitorName: string | null;
  message: string;
  status: "NEW" | "ACKNOWLEDGED" | "RESOLVED" | "DISMISSED";
  createdAt: string;
}

export interface DemoFleetVehicle {
  id: string;
  registrationNumber: string;
  makeModel: string;
  driverName: string;
  tripId: string;
  tripStatus: "ACTIVE" | "PLANNED" | "COMPLETED";
  latitude: number;
  longitude: number;
  speedKmh: number;
  lastUpdatedAt: string;
  routePoints: [number, number][];
}

export const DEMO_QR_CODES: DemoQRCode[] = [
  {
    id: "qr-1",
    token: "WA-VEH-DEMO01",
    category: "VEHICLE",
    displayName: "BR-01-AB-1234 (Swift Dzire)",
    subtitle: "Personal & Fleet Vehicle",
    status: "ACTIVE",
    scansCount: 18,
    alertsCount: 3,
  },
  {
    id: "qr-2",
    token: "WA-HOM-DEMO02",
    category: "HOME",
    displayName: "Kankarbagh Residence Gate",
    subtitle: "Main Entry Gate",
    status: "ACTIVE",
    scansCount: 7,
    alertsCount: 1,
  },
  {
    id: "qr-3",
    token: "WA-SHP-DEMO03",
    category: "SHOP",
    displayName: "Boring Road Office",
    subtitle: "Front Shutter & Reception",
    status: "ACTIVE",
    scansCount: 12,
    alertsCount: 2,
  },
];

export const DEMO_VISITOR_ALERTS: DemoVisitorAlert[] = [
  {
    id: "al-1",
    qrToken: "WA-VEH-DEMO01",
    qrDisplayName: "BR-01-AB-1234 (Swift Dzire)",
    category: "VEHICLE",
    alertType: "Traffic Blockage",
    visitorName: "Commuter",
    message: "Your car is blocking the society exit gate near Boring Road.",
    status: "NEW",
    createdAt: "2026-12-29T09:10:00.000Z",
  },
  {
    id: "al-2",
    qrToken: "WA-HOM-DEMO02",
    qrDisplayName: "Kankarbagh Residence Gate",
    category: "HOME",
    alertType: "Gate Opened / Unlocked",
    visitorName: "Neighbor",
    message: "The side wicket gate appears to be left open.",
    status: "ACKNOWLEDGED",
    createdAt: "2026-12-29T08:30:00.000Z",
  },
  {
    id: "al-3",
    qrToken: "WA-SHP-DEMO03",
    qrDisplayName: "Boring Road Office",
    category: "SHOP",
    alertType: "Send Message",
    visitorName: "Courier Partner",
    message: "Parcel waiting at reception shutter.",
    status: "RESOLVED",
    createdAt: "2026-12-28T17:45:00.000Z",
  },
];

export const DEMO_FLEET_VEHICLES: DemoFleetVehicle[] = [
  {
    id: "veh-1",
    registrationNumber: "BR-01-GC-4421",
    makeModel: "Tata Ace Gold",
    driverName: "Ramesh Kumar",
    tripId: "trip-101",
    tripStatus: "ACTIVE",
    latitude: 25.6093,
    longitude: 85.1065,
    speedKmh: 34,
    lastUpdatedAt: "2026-12-29T09:38:00.000Z",
    routePoints: [
      [25.5941, 85.1376],
      [25.6012, 85.1254],
      [25.6093, 85.1065],
    ],
  },
  {
    id: "veh-2",
    registrationNumber: "BR-01-PB-8890",
    makeModel: "Mahindra Bolero Pik-Up",
    driverName: "Sunil Yadav",
    tripId: "trip-102",
    tripStatus: "ACTIVE",
    latitude: 25.5998,
    longitude: 85.1614,
    speedKmh: 28,
    lastUpdatedAt: "2026-12-29T09:36:00.000Z",
    routePoints: [
      [25.6102, 85.1388],
      [25.6045, 85.1512],
      [25.5998, 85.1614],
    ],
  },
];

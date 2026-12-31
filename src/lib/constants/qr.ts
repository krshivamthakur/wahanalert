export type QRCategoryType = "VEHICLE" | "HOME" | "SHOP";

export interface QRAlertOption {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export const QR_CATEGORY_META: Record<
  QRCategoryType,
  { label: string; badgeClass: string; options: QRAlertOption[] }
> = {
  VEHICLE: {
    label: "Vehicle QR",
    badgeClass: "bg-red-100 text-red-800 border-red-200",
    options: [
      {
        id: "traffic_blockage",
        label: "Traffic Blockage",
        description: "Vehicle is blocking a driveway, gate, or lane",
        icon: "traffic",
      },
      {
        id: "towing_warning",
        label: "Towing Warning",
        description: "Vehicle is in a no-parking / tow-away zone",
        icon: "tow",
      },
      {
        id: "contact_owner",
        label: "Contact Owner",
        description: "Request the vehicle owner to respond urgently",
        icon: "phone",
      },
      {
        id: "send_message",
        label: "Send Message",
        description: "Send a custom note to the vehicle owner",
        icon: "message",
      },
    ],
  },
  HOME: {
    label: "Home / House QR",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    options: [
      {
        id: "gate_security_alert",
        label: "Gate Security Alert",
        description: "Report suspicious activity or security concern at the gate",
        icon: "shield",
      },
      {
        id: "gate_unlocked",
        label: "Gate Opened / Unlocked",
        description: "Notify homeowner that the main gate is left open",
        icon: "lock",
      },
      {
        id: "contact_owner",
        label: "Contact Owner",
        description: "Request the homeowner to respond",
        icon: "phone",
      },
      {
        id: "send_message",
        label: "Send Message",
        description: "Leave a delivery or visitor note",
        icon: "message",
      },
    ],
  },
  SHOP: {
    label: "Shop / Office QR",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    options: [
      {
        id: "gate_security_alert",
        label: "Gate Security Alert",
        description: "Report shutter, lock, or security concern",
        icon: "shield",
      },
      {
        id: "gate_unlocked",
        label: "Shutter / Gate Unlocked",
        description: "Notify shop owner that shutter or entrance is open",
        icon: "lock",
      },
      {
        id: "contact_owner",
        label: "Contact Owner",
        description: "Request shop/office owner response",
        icon: "phone",
      },
      {
        id: "send_message",
        label: "Send Message",
        description: "Send a visitor or delivery message",
        icon: "message",
      },
    ],
  },
};

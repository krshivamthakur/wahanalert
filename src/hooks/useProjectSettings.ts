"use client";

import { useEffect, useState } from "react";

export interface PublicProjectSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  brandColor: string;
  footerText: string;
  supportEmail: string;
  supportPhone: string;
  pilotCity: string;
}

const DEFAULTS: PublicProjectSettings = {
  siteName: "WahanAlert",
  tagline: "Report. Alert. Stay Safe.",
  logoUrl: "/logo/wahanalert-logo.svg",
  brandColor: "#f97316",
  footerText:
    "© 2026 WahanAlert — Report. Alert. Stay Safe. Not a substitute for official emergency dispatch.",
  supportEmail: "info@yourdomain.in",
  supportPhone: "+91 98765 43210",
  pilotCity: "Patna, Bihar",
};

export function useProjectSettings() {
  const [settings, setSettings] = useState<PublicProjectSettings>(DEFAULTS);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await fetch("/api/settings/public");
        if (!ignore && res.ok) {
          const j = await res.json();
          setSettings((prev) => ({ ...prev, ...j }));
        }
      } catch {
        // Use defaults
      }
    }
    void load();
    return () => {
      ignore = true;
    };
  }, []);

  return settings;
}

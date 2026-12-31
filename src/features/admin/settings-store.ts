export interface ProjectSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  brandColor: string;
  footerText: string;
  supportEmail: string;
  supportPhone: string;
  pilotCity: string;
  enableWebRTCCalling: boolean;
  enableMaskedCallback: boolean;
  defaultAllowCalls: boolean;
  defaultAllowMessages: boolean;
  allowPublicRegistrations: boolean;
  maintenanceMode: boolean;
  showSocietyBanner: boolean;
  showNfcSection: boolean;
  lowRadiusKm: number;
  mediumRadiusKm: number;
  highRadiusKm: number;
  criticalRadiusKm: number;
  pushEnabled: boolean;
  emailEnabled: boolean;
  smsEnabled: boolean;
  whatsappEnabled: boolean;
  updatedAt: string;
}

export const DEFAULT_PROJECT_SETTINGS: ProjectSettings = {
  siteName: "WahanAlert",
  tagline: "Report. Alert. Stay Safe.",
  logoUrl: "/logo/wahanalert-logo.svg",
  faviconUrl: "/favicon.ico",
  brandColor: "#f97316",
  footerText: "© 2026 WahanAlert — Report. Alert. Stay Safe. Not a substitute for official emergency dispatch.",
  supportEmail: "info@yourdomain.in",
  supportPhone: "+91 98765 43210",
  pilotCity: "Patna, Bihar",
  enableWebRTCCalling: true,
  enableMaskedCallback: true,
  defaultAllowCalls: false,
  defaultAllowMessages: true,
  allowPublicRegistrations: true,
  maintenanceMode: false,
  showSocietyBanner: true,
  showNfcSection: true,
  lowRadiusKm: 1,
  mediumRadiusKm: 3,
  highRadiusKm: 5,
  criticalRadiusKm: 10,
  pushEnabled: true,
  emailEnabled: true,
  smsEnabled: false,
  whatsappEnabled: false,
  updatedAt: "2026-12-31T08:00:00.000Z",
};

const globalSettingsStore = globalThis as unknown as {
  __wahanalertProjectSettings?: ProjectSettings;
};

export function getProjectSettings(): ProjectSettings {
  if (!globalSettingsStore.__wahanalertProjectSettings) {
    globalSettingsStore.__wahanalertProjectSettings = {
      ...DEFAULT_PROJECT_SETTINGS,
    };
  }
  return globalSettingsStore.__wahanalertProjectSettings;
}

export function updateProjectSettings(
  patch: Partial<Omit<ProjectSettings, "updatedAt">>
): ProjectSettings {
  const current = getProjectSettings();
  const next: ProjectSettings = {
    ...current,
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  globalSettingsStore.__wahanalertProjectSettings = next;
  return next;
}

export function resetProjectSettings(): ProjectSettings {
  globalSettingsStore.__wahanalertProjectSettings = {
    ...DEFAULT_PROJECT_SETTINGS,
    updatedAt: new Date().toISOString(),
  };
  return globalSettingsStore.__wahanalertProjectSettings;
}

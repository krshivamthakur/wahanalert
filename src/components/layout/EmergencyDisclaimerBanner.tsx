import { PhoneCall, AlertTriangle } from "lucide-react";
import { EMERGENCY_DISCLAIMER } from "@/lib/constants/emergency";

export function EmergencyDisclaimerBanner() {
  return (
    <div
      role="region"
      aria-label="Emergency services notice"
      className="border-b border-red-200 bg-red-50 px-4 py-2 text-xs text-red-950 sm:text-sm"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-start gap-2 sm:items-center">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 sm:mt-0" />
          <p className="font-medium leading-snug">{EMERGENCY_DISCLAIMER}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-semibold text-red-800">
          <a
            href="tel:112"
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md bg-red-100 px-2.5 py-1 hover:bg-red-200"
          >
            <PhoneCall className="h-3.5 w-3.5" /> 112
          </a>
          <a
            href="tel:100"
            className="inline-flex min-h-[32px] items-center rounded-md bg-red-100 px-2.5 py-1 hover:bg-red-200"
          >
            Police: 100
          </a>
          <a
            href="tel:108"
            className="inline-flex min-h-[32px] items-center rounded-md bg-red-100 px-2.5 py-1 hover:bg-red-200"
          >
            Ambulance: 108
          </a>
          <a
            href="tel:101"
            className="inline-flex min-h-[32px] items-center rounded-md bg-red-100 px-2.5 py-1 hover:bg-red-200"
          >
            Fire: 101
          </a>
        </div>
      </div>
    </div>
  );
}

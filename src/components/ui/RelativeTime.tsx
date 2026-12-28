"use client";

import { formatRelativeTime } from "@/lib/utils/format";

export function RelativeTime({ isoDate }: { isoDate: string }) {
  return <span suppressHydrationWarning>{formatRelativeTime(isoDate)}</span>;
}

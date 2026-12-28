import { Badge } from "@/components/ui/Badge";
import { STATUS_CONFIG } from "@/lib/constants/alerts";
import type { AlertStatus } from "@/types/database";

export function StatusBadge({ status }: { status: AlertStatus }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.pending;
  return <Badge className={cfg.badgeClass}>{cfg.label}</Badge>;
}

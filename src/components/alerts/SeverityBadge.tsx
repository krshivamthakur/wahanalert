import { Badge } from "@/components/ui/Badge";
import { SEVERITY_CONFIG } from "@/lib/constants/alerts";
import type { AlertSeverity } from "@/types/database";

export function SeverityBadge({ severity }: { severity: AlertSeverity }) {
  const cfg = SEVERITY_CONFIG[severity] ?? SEVERITY_CONFIG.medium;
  return <Badge className={cfg.badgeClass}>{cfg.label} Severity</Badge>;
}

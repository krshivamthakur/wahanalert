import Link from "next/link";
import { MapPin, Clock, CheckCircle2, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "./StatusBadge";
import { SeverityBadge } from "./SeverityBadge";
import { formatDistance } from "@/lib/utils/format";
import { RelativeTime } from "@/components/ui/RelativeTime";
import type { AlertWithCategory } from "@/types/alert";

export function AlertCard({ alert }: { alert: AlertWithCategory }) {
  const isEmergency = alert.report_type === "emergency";

  return (
    <Card className="flex flex-col justify-between transition hover:border-slate-300 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${
                isEmergency
                  ? "bg-red-600 text-white"
                  : "bg-slate-800 text-white"
              }`}
            >
              <ShieldAlert className="h-3 w-3" />
              {isEmergency ? "Emergency" : "Civic"}
            </span>
            {alert.category && (
              <span className="text-xs font-semibold text-slate-600">
                {alert.category.name}
              </span>
            )}
          </div>
          <span className="font-mono text-xs text-slate-400">
            {alert.reference_code}
          </span>
        </div>

        <Link
          href={`/alerts/${alert.id}`}
          className="mt-3 block text-base font-bold text-slate-900 hover:text-red-600"
        >
          {alert.title}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
          {alert.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <StatusBadge status={alert.status} />
          <SeverityBadge severity={alert.severity} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />
          <span className="max-w-[200px] truncate">{alert.location}</span>
          {alert.distance_meters !== undefined && (
            <span className="font-medium text-slate-700">
              · {formatDistance(alert.distance_meters)}
            </span>
          )}
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            {alert.confirmation_count}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            <RelativeTime isoDate={alert.created_at} />
          </span>
        </div>
      </div>
    </Card>
  );
}

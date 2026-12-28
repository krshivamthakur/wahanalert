import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Clock, ArrowLeft, ShieldAlert } from "lucide-react";
import { getPublicAlertById } from "@/features/alerts/queries";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/alerts/StatusBadge";
import { SeverityBadge } from "@/components/alerts/SeverityBadge";
import { ConfirmAlertButton } from "@/components/alerts/ConfirmAlertButton";
import { LiveAlertMapWrapper } from "@/components/map/LiveAlertMapWrapper";
import { RelativeTime } from "@/components/ui/RelativeTime";

async function AlertDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { alert } = await getPublicAlertById(id);
  if (!alert) notFound();

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold uppercase ${
                alert.report_type === "emergency"
                  ? "bg-red-600 text-white"
                  : "bg-slate-800 text-white"
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              {alert.report_type}
            </span>
            {alert.category && (
              <span className="text-sm font-semibold text-slate-700">
                {alert.category.name}
              </span>
            )}
          </div>
          <span className="font-mono text-xs text-slate-500">
            Ref: {alert.reference_code}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          {alert.title}
        </h1>

        <div className="flex flex-wrap gap-2">
          <StatusBadge status={alert.status} />
          <SeverityBadge severity={alert.severity} />
        </div>

        <p className="text-base leading-relaxed text-slate-700">
          {alert.description}
        </p>

        <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-slate-400" />
            {alert.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-slate-400" />
            Updated <RelativeTime isoDate={alert.updated_at} />
          </span>
        </div>

        <div className="pt-2">
          <ConfirmAlertButton
            alertId={alert.id}
            initialCount={alert.confirmation_count}
          />
        </div>
      </Card>

      <LiveAlertMapWrapper
        alerts={[alert]}
        centerLat={alert.latitude}
        centerLng={alert.longitude}
        heightClass="h-[340px]"
      />
    </div>
  );
}

export default function AlertDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href="/alerts"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Public Alerts
      </Link>
      <Suspense fallback={<div className="text-sm text-slate-500">Loading alert…</div>}>
        <AlertDetailContent params={params} />
      </Suspense>
    </div>
  );
}

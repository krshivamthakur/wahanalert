"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Navigation, AlertTriangle, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { createAlertSchema, type CreateAlertInput } from "@/lib/validations/alert";
import { INITIAL_CATEGORIES } from "@/lib/constants/categories";
import { PATNA_CENTER, REPORT_TYPES, SEVERITY_CONFIG } from "@/lib/constants/alerts";
import { useGeolocation } from "@/hooks/useGeolocation";
import { Card } from "@/components/ui/Card";

const LocationPickerMap = dynamic(
  () => import("@/components/map/LocationPickerMap").then((m) => m.LocationPickerMap),
  { ssr: false }
);

export function ReportAlertForm() {
  const [step, setStep] = useState<"edit" | "review" | "submitted">("edit");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const geo = useGeolocation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<CreateAlertInput>({
    resolver: zodResolver(createAlertSchema),
    defaultValues: {
      reportType: "civic",
      categoryId: INITIAL_CATEGORIES[4].id,
      severity: "medium",
      latitude: PATNA_CENTER.lat,
      longitude: PATNA_CENTER.lng,
      city: "Patna",
      title: "",
      description: "",
      location: "",
    },
  });

  const values = watch();
  const filteredCategories = INITIAL_CATEGORIES.filter(
    (c) => c.default_report_type === values.reportType
  );

  function handleUseGps() {
    geo.requestLocation();
  }

  // Sync GPS coordinates when granted
  if (
    geo.status === "granted" &&
    (values.latitude !== geo.latitude || values.longitude !== geo.longitude)
  ) {
    setValue("latitude", Number(geo.latitude.toFixed(6)));
    setValue("longitude", Number(geo.longitude.toFixed(6)));
  }

  async function goToReview() {
    const valid = await trigger();
    if (valid) {
      setStep("review");
    }
  }

  async function onSubmit(data: CreateAlertInput) {
    setSubmitError(null);
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(json.error || "Failed to submit alert. Please sign in and try again.");
        setStep("edit");
        return;
      }
      setReferenceCode(json.referenceCode ?? "WA-PENDING");
      setStep("submitted");
    } catch {
      setSubmitError("Network error while submitting alert.");
      setStep("edit");
    }
  }

  if (step === "submitted") {
    return (
      <Card className="mx-auto max-w-2xl border-emerald-200 bg-emerald-50/40 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="mt-4 text-2xl font-bold text-slate-900">
          Alert Submitted for Review
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Your report has been saved with <strong>pending</strong> status and will be reviewed by a moderator before public publication.
        </p>
        <div className="mt-5 inline-block rounded-lg border border-emerald-300 bg-white px-5 py-3">
          <span className="block text-xs font-semibold uppercase text-slate-500">
            Alert Reference Number
          </span>
          <span className="font-mono text-xl font-bold text-slate-900">
            {referenceCode}
          </span>
        </div>
        <p className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-900">
          Reminder: WahanAlert does NOT automatically dispatch police, ambulance, or fire services. Call 112, 100, 108, or 101 if immediate help is required.
        </p>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitError && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800">
          {submitError}
        </div>
      )}

      {step === "edit" ? (
        <>
          <Card className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">1. Reporting Type & Category</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {REPORT_TYPES.map((rt) => (
                <label
                  key={rt.value}
                  className={`cursor-pointer rounded-xl border p-4 transition ${
                    values.reportType === rt.value
                      ? rt.value === "emergency"
                        ? "border-red-600 bg-red-50"
                        : "border-slate-900 bg-slate-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    value={rt.value}
                    {...register("reportType")}
                    className="sr-only"
                  />
                  <span className="block font-bold text-slate-900">{rt.label}</span>
                  <span className="mt-1 block text-xs text-slate-600">{rt.description}</span>
                </label>
              ))}
            </div>

            {values.reportType === "emergency" && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>
                  For immediate life-threatening emergencies, please call <strong>112</strong>, <strong>100</strong>, <strong>108</strong>, or <strong>101</strong> first.
                </span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">Category</label>
                <select
                  {...register("categoryId")}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  {(filteredCategories.length > 0 ? filteredCategories : INITIAL_CATEGORIES).map(
                    (cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    )
                  )}
                </select>
                {errors.categoryId && (
                  <p className="mt-1 text-xs text-red-600">{errors.categoryId.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Severity</label>
                <select
                  {...register("severity")}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  {Object.entries(SEVERITY_CONFIG).map(([key, cfg]) => (
                    <option key={key} value={key}>
                      {cfg.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">2. Incident Details</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700">Short Title</label>
              <input
                type="text"
                placeholder="e.g., Waterlogging near Kankarbagh Main Road"
                {...register("title")}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Description</label>
              <textarea
                rows={4}
                placeholder="Describe what happened, lane/direction affected, and any safety hazards..."
                {...register("description")}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Vehicle Details (Optional, where lawful and relevant)
              </label>
              <input
                type="text"
                placeholder="e.g., White SUV blocking gate"
                {...register("vehicleDetails")}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </Card>

          <Card className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">3. Location</h2>
              <button
                type="button"
                onClick={handleUseGps}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Navigation className="h-3.5 w-3.5" />
                {geo.status === "requesting" ? "Locating..." : "Use My GPS Location"}
              </button>
            </div>
            <p className="text-xs text-slate-500">
              We ask your permission before accessing GPS. You can also click on the map or enter an address manually.
            </p>
            {geo.error && <p className="text-xs text-amber-700">{geo.error}</p>}

            <LocationPickerMap
              latitude={values.latitude}
              longitude={values.longitude}
              onChange={(lat, lng) => {
                setValue("latitude", lat);
                setValue("longitude", lng);
              }}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Address / Landmark
                </label>
                <div className="relative mt-1">
                  <MapPin className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="e.g., Near Boring Road Crossing, Patna"
                    {...register("location")}
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900"
                  />
                </div>
                {errors.location && (
                  <p className="mt-1 text-xs text-red-600">{errors.location.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    {...register("latitude", { valueAsNumber: true })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    {...register("longitude", { valueAsNumber: true })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={goToReview}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-red-700 sm:w-auto"
            >
              Review Report
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </>
      ) : (
        <Card className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Review Your Report</h2>
          <dl className="grid gap-3 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">Type</dt>
              <dd className="font-semibold capitalize text-slate-900">{values.reportType}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">Severity</dt>
              <dd className="font-semibold capitalize text-slate-900">{values.severity}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase text-slate-500">Title</dt>
              <dd className="font-semibold text-slate-900">{values.title}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase text-slate-500">Description</dt>
              <dd className="text-slate-700">{values.description}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase text-slate-500">Location</dt>
              <dd className="text-slate-700">
                {values.location} ({values.latitude}, {values.longitude})
              </dd>
            </div>
          </dl>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setStep("edit")}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Edit
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? "Submitting..." : "Submit Alert for Review"}
            </button>
          </div>
        </Card>
      )}
    </form>
  );
}

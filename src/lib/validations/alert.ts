import { z } from "zod";

export const createAlertSchema = z.object({
  reportType: z.enum(["emergency", "civic"]),
  categoryId: z.string().min(1, "Please select an alert category"),
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(140, "Title must be at most 140 characters"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description must be at most 2000 characters"),
  severity: z.enum(["low", "medium", "high", "critical"]),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  location: z
    .string()
    .trim()
    .min(3, "Please provide a human-readable location or landmark")
    .max(300, "Location must be at most 300 characters"),
  city: z.string().trim().min(2).max(80),
  vehicleDetails: z.string().trim().max(160).optional(),
  incidentAt: z.string().optional(),
});

export type CreateAlertInput = z.infer<typeof createAlertSchema>;

export const moderationUpdateSchema = z.object({
  status: z.enum(["pending", "verified", "in_progress", "resolved", "rejected", "expired"]),
  note: z.string().trim().max(500).optional(),
  rejectionReason: z.string().trim().max(500).optional(),
});

export const reportAbuseSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(5, "Please describe why this alert is misleading or inappropriate")
    .max(500),
});

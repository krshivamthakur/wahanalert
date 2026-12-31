import { z } from "zod";

export const createQRSchema = z.object({
  category: z.enum(["VEHICLE", "HOME", "SHOP"]),
  displayName: z.string().trim().min(2, "Display name is required").max(100),
  subtitle: z.string().trim().max(120).optional(),
  allowMessages: z.boolean().default(true),
  allowCalls: z.boolean().default(false),
});

export const publicAlertSubmitSchema = z.object({
  qrCode: z.string().trim().min(4),
  alertType: z.string().trim().min(2).max(60),
  visitorName: z.string().trim().max(80).optional(),
  visitorPhone: z.string().trim().max(20).optional(),
  message: z.string().trim().max(600).optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
});

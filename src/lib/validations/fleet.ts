import { z } from "zod";

export const createFleetSchema = z.object({
  name: z.string().trim().min(2, "Fleet name is required").max(100),
  description: z.string().trim().max(300).optional(),
});

export const createDriverSchema = z.object({
  name: z.string().trim().min(2, "Driver name is required").max(100),
  phone: z.string().trim().min(8, "Phone number is required").max(20),
  licenseNo: z.string().trim().max(40).optional(),
  fleetId: z.string().optional(),
  pin: z.string().trim().min(4, "PIN must be at least 4 digits").max(8),
});

export const createVehicleSchema = z.object({
  registrationNumber: z.string().trim().min(4, "Registration number is required").max(30),
  makeModel: z.string().trim().max(80).optional(),
  vehicleType: z.string().trim().max(40).optional(),
  fleetId: z.string().optional(),
});

export const createTripSchema = z.object({
  fleetId: z.string().optional(),
  vehicleId: z.string().min(1, "Vehicle is required"),
  driverId: z.string().min(1, "Driver is required"),
  startLabel: z.string().trim().min(2, "Start location label is required").max(120),
});

export const trackingLocationSchema = z.object({
  tripId: z.string().min(1),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracyM: z.number().min(0).optional(),
  speedKmh: z.number().min(0).max(300).optional(),
  heading: z.number().min(0).max(360).optional(),
});

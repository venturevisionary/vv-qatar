import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1).optional(),
  AUTH_SECRET: z.string().min(1).optional(),
  AUTH_URL: z.string().url().optional(),
  CAL_COM_BOOKING_URL: z.string().url().optional(),
});

export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  AUTH_SECRET: process.env.AUTH_SECRET,
  AUTH_URL: process.env.AUTH_URL,
  CAL_COM_BOOKING_URL: process.env.CAL_COM_BOOKING_URL,
});

export function requireServerEnv(name: keyof typeof env) {
  const value = env[name];

  if (!value) {
    throw new Error(`Missing required server environment variable: ${name}`);
  }

  return value;
}

export function getCalComBookingUrl() {
  const value = env.CAL_COM_BOOKING_URL?.trim();

  if (!value || value.includes("your-username")) {
    return null;
  }

  return value.replace(/\/$/, "");
}

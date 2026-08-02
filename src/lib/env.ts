import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1).optional(),
  AUTH_SECRET: z.string().min(1).optional(),
  AUTH_URL: z.string().url().optional(),
  // Full URL (https://cal.com/user/event) or short link (user/event)
  CAL_COM_BOOKING_URL: z.string().min(1).optional(),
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

export type CalComBooking = {
  /** Path used by Cal.com embed, e.g. username/free-consultation */
  calLink: string;
  /** Public booking page URL */
  bookingUrl: string;
};

function isPlaceholder(value: string) {
  const lower = value.toLowerCase();
  return (
    lower.includes("your-username") ||
    lower.includes("your_username") ||
    lower.includes("your-event") ||
    lower.includes("example")
  );
}

/**
 * Reads Cal.com booking config from CAL_COM_BOOKING_URL.
 * Accepts either a full https://cal.com/... URL or a short "user/event" path.
 */
export function getCalComBooking(): CalComBooking | null {
  const raw = env.CAL_COM_BOOKING_URL?.trim();

  if (!raw || isPlaceholder(raw)) {
    return null;
  }

  let calLink = raw.replace(/^\/+|\/+$/g, "");

  if (/^https?:\/\//i.test(raw)) {
    try {
      const url = new URL(raw);
      calLink = url.pathname.replace(/^\/+|\/+$/g, "");
    } catch {
      return null;
    }
  }

  // Expect username/event-slug (optionally with team path segments)
  if (!calLink || !calLink.includes("/")) {
    return null;
  }

  return {
    calLink,
    bookingUrl: `https://cal.com/${calLink}`,
  };
}

/** @deprecated Prefer getCalComBooking() */
export function getCalComBookingUrl() {
  return getCalComBooking()?.bookingUrl ?? null;
}

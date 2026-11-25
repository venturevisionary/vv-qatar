import { z } from "zod";

const emptyToUndefined = (value: string | undefined) => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

const envSchema = z.object({
  DATABASE_URL: z.string().min(1).optional(),
  AUTH_SECRET: z.string().min(1).optional(),
  AUTH_URL: z.string().url().optional(),
  ADMIN_MASTER_KEY: z.string().min(8).optional(),
  IMGBB_API_KEY: z.string().min(8).optional(),
  // Full URL (https://cal.com/user/event) or short link (user/event)
  CAL_COM_BOOKING_URL: z.string().min(1).optional(),
});

export const env = envSchema.parse({
  DATABASE_URL: emptyToUndefined(process.env.DATABASE_URL),
  AUTH_SECRET: emptyToUndefined(process.env.AUTH_SECRET),
  AUTH_URL: emptyToUndefined(process.env.AUTH_URL),
  ADMIN_MASTER_KEY: emptyToUndefined(process.env.ADMIN_MASTER_KEY),
  IMGBB_API_KEY: emptyToUndefined(process.env.IMGBB_API_KEY),
  CAL_COM_BOOKING_URL: emptyToUndefined(process.env.CAL_COM_BOOKING_URL),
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
    lower.includes("example") ||
    lower.includes("change-me") ||
    lower.includes("xxxxxxxx")
  );
}

/**
 * Reads Cal.com booking config from CAL_COM_BOOKING_URL.
 * Accepts a full https://cal.com/... URL or a short "user/event" path.
 * Team links (team/name/event) and profile links (username) are both valid.
 */
export function getCalComBooking(): CalComBooking | null {
  const raw = env.CAL_COM_BOOKING_URL?.trim();

  if (!raw || isPlaceholder(raw)) {
    return null;
  }

  let calLink = raw.replace(/^\/+|\/+$/g, "");
  const params = new URLSearchParams();

  if (/^https?:\/\//i.test(raw)) {
    try {
      const url = new URL(raw);
      if (!/(^|\.)cal\.com$/i.test(url.hostname)) {
        return null;
      }
      calLink = url.pathname.replace(/^\/+|\/+$/g, "");
      url.searchParams.forEach((value, key) => {
        if (!["embed", "layout", "theme", "overlayCalendar"].includes(key)) {
          params.set(key, value);
        }
      });
    } catch {
      return null;
    }
  }

  calLink = calLink.replace(/\/embed$/, "");
  if (!calLink || calLink.includes("..")) {
    return null;
  }

  const search = params.toString();
  return {
    calLink,
    bookingUrl: `https://cal.com/${calLink}${search ? `?${search}` : ""}`,
  };
}

/** @deprecated Prefer getCalComBooking() */
export function getCalComBookingUrl() {
  return getCalComBooking()?.bookingUrl ?? null;
}

export function getAdminMasterKey() {
  const key = env.ADMIN_MASTER_KEY?.trim();
  if (!key) return null;
  const lower = key.toLowerCase();
  // Reject only obvious example placeholders from .env.example
  if (
    lower.includes("replace-with") ||
    lower.includes("your-master") ||
    lower.includes("xxxxxxxx")
  ) {
    return null;
  }
  return key;
}

export function getImgbbApiKey() {
  const key = env.IMGBB_API_KEY?.trim();
  if (!key) return null;
  const lower = key.toLowerCase();
  if (lower.includes("replace-with") || lower.includes("xxxxxxxx") || lower.includes("your-")) {
    return null;
  }
  return key;
}

/** Site setting key that stores the pixel / analytics configuration. */
export const TRACKING_SETTING_KEY = "tracking";

export type TrackingProvider =
  | "metaPixel"
  | "ga4"
  | "gtm"
  | "tiktok"
  | "linkedinInsight";

export type TrackingEntry = { id: string; enabled: boolean };

export type TrackingConfig = Record<TrackingProvider, TrackingEntry>;

export const EMPTY_TRACKING_CONFIG: TrackingConfig = {
  metaPixel: { id: "", enabled: false },
  ga4: { id: "", enabled: false },
  gtm: { id: "", enabled: false },
  tiktok: { id: "", enabled: false },
  linkedinInsight: { id: "", enabled: false },
};

/**
 * IDs are interpolated into inline <script> tags, so each one must match its
 * provider's exact format — this is the only thing standing between an admin
 * typo (or a malicious value) and script injection on every public page.
 */
export const TRACKING_ID_PATTERNS: Record<TrackingProvider, RegExp> = {
  metaPixel: /^\d{10,20}$/,
  ga4: /^G-[A-Z0-9]{4,16}$/,
  gtm: /^GTM-[A-Z0-9]{4,12}$/,
  tiktok: /^[A-Z0-9]{10,30}$/,
  linkedinInsight: /^\d{5,12}$/,
};

export const TRACKING_PROVIDERS: Array<{
  key: TrackingProvider;
  label: string;
  placeholder: string;
  help: string;
  whereToFind: string;
}> = [
  {
    key: "metaPixel",
    label: "Meta (Facebook) Pixel",
    placeholder: "e.g. 123456789012345",
    help: "Tracks page views and leads for Facebook & Instagram ads.",
    whereToFind: "Meta Events Manager → Data sources → your Pixel → Dataset ID",
  },
  {
    key: "ga4",
    label: "Google Analytics 4",
    placeholder: "e.g. G-ABC123XYZ",
    help: "Visitor analytics and lead conversions in Google Analytics.",
    whereToFind: "Google Analytics → Admin → Data streams → Web → Measurement ID",
  },
  {
    key: "gtm",
    label: "Google Tag Manager",
    placeholder: "e.g. GTM-ABC1234",
    help: "Manage any other tags from one GTM container.",
    whereToFind: "Tag Manager → your container → ID at the top (GTM-…)",
  },
  {
    key: "tiktok",
    label: "TikTok Pixel",
    placeholder: "e.g. C1A2B3C4D5E6F7G8H9I0",
    help: "Tracks page views and form submissions for TikTok ads.",
    whereToFind: "TikTok Ads Manager → Assets → Events → Web events → Pixel ID",
  },
  {
    key: "linkedinInsight",
    label: "LinkedIn Insight Tag",
    placeholder: "e.g. 1234567",
    help: "Tracks website visits and conversions for LinkedIn Campaign Manager.",
    whereToFind:
      "LinkedIn Campaign Manager → Analyze → Insight Tag → Partner ID (numeric)",
  },
];

/** Pulls the ID out of a pasted install snippet or URL (e.g. the whole GTM <script> block). */
const EMBEDDED_ID_PATTERNS: Partial<Record<TrackingProvider, RegExp>> = {
  gtm: /GTM-[A-Z0-9]{4,12}/i,
  ga4: /\bG-[A-Z0-9]{4,16}\b/i,
};

export function normalizeTrackingId(provider: TrackingProvider, raw: unknown) {
  const value = String(raw ?? "").trim();
  if (provider === "metaPixel" || provider === "linkedinInsight") {
    return value.replace(/\D/g, "");
  }
  const embedded = EMBEDDED_ID_PATTERNS[provider]?.exec(value);
  return (embedded ? embedded[0] : value).toUpperCase();
}

export function isValidTrackingId(provider: TrackingProvider, id: string) {
  return TRACKING_ID_PATTERNS[provider].test(id);
}

/** Parse an untrusted stored value into a config, dropping anything malformed. */
export function parseTrackingConfig(raw: unknown): TrackingConfig {
  const source = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const config = structuredClone(EMPTY_TRACKING_CONFIG);
  for (const { key } of TRACKING_PROVIDERS) {
    const entry = source[key] as Partial<TrackingEntry> | undefined;
    const id = normalizeTrackingId(key, entry?.id);
    if (id && isValidTrackingId(key, id)) {
      config[key] = { id, enabled: Boolean(entry?.enabled) };
    }
  }
  return config;
}

/** Only providers that are switched on and have a valid ID. */
export function activeTracking(config: TrackingConfig) {
  const active: Partial<Record<TrackingProvider, string>> = {};
  for (const { key } of TRACKING_PROVIDERS) {
    const entry = config[key];
    if (entry.enabled && isValidTrackingId(key, entry.id)) active[key] = entry.id;
  }
  return active;
}

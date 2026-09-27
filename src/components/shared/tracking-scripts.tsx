import { cache } from "react";

import { TrackingPixels } from "@/components/shared/tracking-pixels";
import { getSiteSetting } from "@/lib/content";
import {
  activeTracking,
  EMPTY_TRACKING_CONFIG,
  parseTrackingConfig,
  TRACKING_SETTING_KEY,
} from "@/lib/tracking-config";

const getActiveTracking = cache(async () => {
  const raw = await getSiteSetting<unknown>(TRACKING_SETTING_KEY, EMPTY_TRACKING_CONFIG);
  return activeTracking(parseTrackingConfig(raw));
});

/** Loads pixel IDs saved in admin → Tracking & Pixels and injects their base code. */
export async function TrackingScripts() {
  const ids = await getActiveTracking();
  if (Object.keys(ids).length === 0) return null;
  return <TrackingPixels ids={ids} />;
}

/** No-JS fallbacks; Google requires the GTM iframe immediately after the opening <body> tag. */
export async function TrackingNoscript() {
  const ids = await getActiveTracking();
  if (!ids.gtm && !ids.metaPixel) return null;

  return (
    <>
      {ids.gtm ? (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${ids.gtm}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
      ) : null}
      {ids.metaPixel ? (
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${ids.metaPixel}&ev=PageView&noscript=1`}
          />
        </noscript>
      ) : null}
    </>
  );
}

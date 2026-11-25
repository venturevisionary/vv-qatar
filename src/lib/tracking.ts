"use client";

type Fbq = (...args: unknown[]) => void;
type Gtag = (...args: unknown[]) => void;
type Ttq = { page: () => void; track: (event: string, data?: Record<string, unknown>) => void };

declare global {
  interface Window {
    fbq?: Fbq;
    gtag?: Gtag;
    ttq?: Ttq;
    dataLayer?: unknown[];
  }
}

export type LeadEventSource =
  | "welcome_popup"
  | "quick_intake"
  | "business_intake"
  | "eligibility_check"
  | "newsletter";

/** Fire a conversion on every configured pixel. Safe to call when none are installed. */
export function trackLead(source: LeadEventSource, details: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const isSubscribe = source === "newsletter";
  const params = { content_name: source, ...details };

  try {
    window.fbq?.("track", isSubscribe ? "Subscribe" : "Lead", params);
    window.gtag?.("event", isSubscribe ? "sign_up" : "generate_lead", {
      lead_source: source,
      ...details,
    });
    window.ttq?.track(isSubscribe ? "Subscribe" : "SubmitForm", params);
    pushDataLayer({
      event: isSubscribe ? "sign_up" : "generate_lead",
      lead_source: source,
      ...details,
    });
  } catch {
    // Tracking must never break a form submission.
  }
}

/** Created on demand so events fired before GTM finishes loading are still queued for it. */
function pushDataLayer(payload: Record<string, unknown>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

/** Record a page view after client-side navigation (the initial load is tracked by the base code). */
export function trackPageView() {
  if (typeof window === "undefined") return;
  try {
    window.fbq?.("track", "PageView");
    window.ttq?.page();
    // GTM can't see App Router navigations on its own; fire on the next frame so the new title is set.
    requestAnimationFrame(() =>
      pushDataLayer({
        event: "virtual_page_view",
        page_path: window.location.pathname + window.location.search,
        page_location: window.location.href,
        page_title: document.title,
      })
    );
  } catch {
    // Ignore — analytics is best-effort.
  }
}

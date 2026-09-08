export type BlogLinkKind = "website" | "email" | "phone" | "whatsapp" | "page";

export type BlogLink = {
  label: string;
  url: string;
  kind?: BlogLinkKind;
};

export const blogLinkPresets: Array<{
  kind: BlogLinkKind;
  label: string;
  url: string;
}> = [
  { kind: "page", label: "Free eligibility check", url: "/eligibility" },
  { kind: "page", label: "Contact us", url: "/contact" },
  { kind: "page", label: "Visa types", url: "/visa-types" },
  { kind: "page", label: "Countries", url: "/countries" },
  { kind: "page", label: "Services", url: "/services" },
];

function looksLikeEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function normalizeBlogLinkUrl(raw: string, kind?: BlogLinkKind): string {
  const value = raw.trim();
  if (!value) return "";

  if (kind === "email" || value.startsWith("mailto:")) {
    const email = value.replace(/^mailto:/i, "");
    return `mailto:${email}`;
  }
  if (kind === "phone" || value.startsWith("tel:")) {
    const phone = value.replace(/^tel:/i, "").replace(/\s+/g, "");
    return `tel:${phone}`;
  }
  if (kind === "whatsapp") {
    const digits = value.replace(/[^\d]/g, "");
    if (value.startsWith("https://wa.me/") || value.startsWith("http://wa.me/")) {
      return value;
    }
    return digits ? `https://wa.me/${digits}` : "";
  }
  if (kind === "page" || value.startsWith("/")) {
    return value.startsWith("/") ? value : `/${value}`;
  }
  if (/^https?:\/\//i.test(value)) return value;
  if (looksLikeEmail(value)) return `mailto:${value}`;
  if (/^\+?\d[\d\s-]{6,}$/.test(value)) {
    return `tel:${value.replace(/\s+/g, "")}`;
  }
  return `https://${value}`;
}

export function parseBlogLinks(raw: unknown): BlogLink[] {
  let list: unknown = raw;
  if (typeof raw === "string") {
    try {
      list = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(list)) return [];

  return list.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const label = String(record.label || "").trim();
    const url = String(record.url || "").trim();
    if (!label || !url) return [];
    const kind = (
      ["website", "email", "phone", "whatsapp", "page"] as const
    ).includes(record.kind as BlogLinkKind)
      ? (record.kind as BlogLinkKind)
      : "website";
    return [{ label, url: normalizeBlogLinkUrl(url, kind), kind }];
  });
}

export function blogLinksToJson(links: BlogLink[]) {
  return JSON.stringify(parseBlogLinks(links));
}

export function isInternalBlogHref(url: string) {
  return url.startsWith("/");
}

export function blogLinkAnchorProps(url: string) {
  if (isInternalBlogHref(url) || url.startsWith("mailto:") || url.startsWith("tel:")) {
    return {};
  }
  return { target: "_blank" as const, rel: "noreferrer" };
}

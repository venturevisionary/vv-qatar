/** Shared SEO copy rules for admin UI and validation hints. */

export const SEO_TITLE_MAX = 60;
export const SEO_TITLE_SOFT_MIN = 30;
export const META_DESC_SOFT_MIN = 120;
export const META_DESC_MAX = 160;

export const SEO_TITLE_HINT =
  "Google SERP title (≈30–60 chars). Do not paste the H1 here — keep SEO title and H1 separate.";

export const H1_HINT =
  "Visible page headline (H1). Independent of the SEO title and the article body — do not put H1 inside the content editor.";

export const META_DESC_HINT =
  "Format: primary keyword + clear benefit + soft next step. Aim for 120–160 characters (ideal ≈155).";

export function seoTitleStatus(value: string) {
  const len = value.trim().length;
  if (len === 0) return { ok: true as const, label: "Optional — falls back to post title" };
  if (len < SEO_TITLE_SOFT_MIN)
    return { ok: false as const, label: `${len}/${SEO_TITLE_MAX} — a bit short` };
  if (len <= SEO_TITLE_MAX)
    return { ok: true as const, label: `${len}/${SEO_TITLE_MAX} — good length` };
  return { ok: false as const, label: `${len}/${SEO_TITLE_MAX} — may truncate in Google` };
}

export function metaDescStatus(value: string) {
  const len = value.trim().length;
  if (len === 0) return { ok: false as const, label: "Add a meta description (120–160 chars)" };
  if (len < META_DESC_SOFT_MIN)
    return { ok: false as const, label: `${len}/${META_DESC_MAX} — too short` };
  if (len <= META_DESC_MAX)
    return { ok: true as const, label: `${len}/${META_DESC_MAX} — good length` };
  return { ok: false as const, label: `${len}/${META_DESC_MAX} — too long (will truncate)` };
}

export function formatMetaDescriptionDraft(parts: {
  keyword: string;
  benefit: string;
  cta?: string;
}) {
  const keyword = parts.keyword.trim();
  const benefit = parts.benefit.trim();
  const cta = parts.cta?.trim() || "Talk to our Doha consultants today.";
  return [keyword, benefit, cta].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

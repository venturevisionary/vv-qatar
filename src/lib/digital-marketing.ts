import { cache } from "react";

import {
  digitalMarketingFallback,
  type DigitalCard,
  type DigitalCategory,
  type DigitalMarketingContent,
  type DigitalStep,
  type PricingTier,
} from "@/data/digital-marketing";
import { databaseOrFallback } from "@/lib/db-guard";
import { prisma } from "@/lib/prisma";

export const DIGITAL_MARKETING_PAGE_ID = "default";

const MAX_STEPS = 12;
const MAX_CATEGORIES = 12;
const MAX_CARDS = 8;
const MAX_LINES = 12;

export type { DigitalCard, DigitalCategory, DigitalMarketingContent, DigitalStep, PricingTier };

function clip(value: unknown, max: number, fallback = "") {
  const text = typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
  const chosen = text || fallback;
  return chosen.slice(0, max);
}

function linesFrom(value: unknown, maxItems: number, maxLen: number) {
  const source = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split("\n")
      : [];
  const out: string[] = [];
  for (const item of source) {
    if (typeof item !== "string") continue;
    const text = item.replace(/\s+/g, " ").trim().slice(0, maxLen);
    if (!text) continue;
    out.push(text);
    if (out.length >= maxItems) break;
  }
  return out;
}

function asRecord(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function slugId(value: unknown, fallback: string) {
  const raw = typeof value === "string" ? value.trim() : "";
  const safe = raw.replace(/[^a-zA-Z0-9-_]/g, "").slice(0, 80);
  return safe || fallback;
}

function uniqueId(id: string, seen: Set<string>) {
  let next = id;
  let n = 2;
  while (seen.has(next)) next = `${id}-${n++}`;
  seen.add(next);
  return next;
}

function copyContent(source: DigitalMarketingContent): DigitalMarketingContent {
  return structuredClone(source);
}

function markSingleHighlight(tiers: PricingTier[]) {
  let seen = false;
  return tiers.map((tier) => {
    const highlighted = tier.highlighted && !seen;
    if (highlighted) seen = true;
    return { ...tier, highlighted };
  });
}

type Fail = { ok: false; error: string };
type StepsResult = { ok: true; steps: DigitalStep[] } | Fail;
type CategoriesResult = { ok: true; categories: DigitalCategory[] } | Fail;
type TiersResult = { ok: true; tiers: PricingTier[] } | Fail;

function readSteps(value: unknown, strict: boolean): StepsResult {
  const fallback = digitalMarketingFallback.steps.map((step) => ({ ...step }));
  if (!Array.isArray(value)) {
    return strict
      ? { ok: false, error: "Add at least one step." }
      : { ok: true, steps: fallback };
  }
  if (strict && value.length > MAX_STEPS) {
    return { ok: false, error: `Use ${MAX_STEPS} steps or fewer.` };
  }
  const seen = new Set<string>();
  const steps: DigitalStep[] = [];
  const source = value.slice(0, MAX_STEPS);
  for (const [index, item] of source.entries()) {
    const row = asRecord(item);
    const title = clip(row?.title, 80);
    const text = clip(row?.text, 360);
    if (!title || !text) {
      if (strict) {
        return {
          ok: false,
          error: `Step ${index + 1} needs a title and a short description.`,
        };
      }
      continue;
    }
    steps.push({
      id: uniqueId(slugId(row?.id, `step-${index + 1}`), seen),
      title,
      text,
    });
  }
  if (!steps.length) {
    return strict
      ? { ok: false, error: "Add at least one step." }
      : { ok: true, steps: fallback };
  }
  return { ok: true, steps };
}

function readCard(row: Record<string, unknown> | null, index: number, seen: Set<string>, strict: boolean) {
  const title = clip(row?.title, 80);
  const summary = clip(row?.summary, 320);
  const included = linesFrom(row?.included, MAX_LINES, 160);
  if (!title || !summary || included.length === 0) {
    if (strict) {
      return {
        ok: false as const,
        error: `Card ${index + 1} needs a title, a summary, and at least one included item.`,
      };
    }
    return null;
  }
  const card: DigitalCard = {
    id: uniqueId(slugId(row?.id, `card-${index + 1}`), seen),
    title,
    summary,
    included,
  };
  return { ok: true as const, card };
}

function readCategories(value: unknown, strict: boolean): CategoriesResult {
  const fallback = structuredClone(digitalMarketingFallback.categories);
  if (!Array.isArray(value)) {
    return strict
      ? { ok: false, error: "Add at least one category." }
      : { ok: true, categories: fallback };
  }
  if (strict && value.length > MAX_CATEGORIES) {
    return { ok: false, error: `Use ${MAX_CATEGORIES} categories or fewer.` };
  }
  const seen = new Set<string>();
  const categories: DigitalCategory[] = [];
  for (const [index, item] of value.slice(0, MAX_CATEGORIES).entries()) {
    const row = asRecord(item);
    const title = clip(row?.title, 80);
    const description = clip(row?.description, 360);
    if (!title || !description) {
      if (strict) {
        return {
          ok: false,
          error: `Category ${index + 1} needs a title and a description.`,
        };
      }
      continue;
    }
    const rawCards = Array.isArray(row?.cards) ? row.cards : [];
    if (strict && rawCards.length > MAX_CARDS) {
      return { ok: false, error: `Use ${MAX_CARDS} cards or fewer in each category.` };
    }
    const cardIds = new Set<string>();
    const cards: DigitalCard[] = [];
    for (const [cardIndex, cardItem] of rawCards.slice(0, MAX_CARDS).entries()) {
      const parsed = readCard(asRecord(cardItem), cardIndex, cardIds, strict);
      if (!parsed) continue;
      if (!parsed.ok) return parsed;
      cards.push(parsed.card);
    }
    if (!cards.length) {
      if (strict) {
        return { ok: false, error: `"${title}" needs at least one card.` };
      }
      continue;
    }
    categories.push({
      id: uniqueId(slugId(row?.id, `category-${index + 1}`), seen),
      title,
      description,
      cards,
    });
  }
  if (!categories.length) {
    return strict
      ? { ok: false, error: "Add at least one category." }
      : { ok: true, categories: fallback };
  }
  return { ok: true, categories };
}

function readTiers(value: unknown, strict: boolean): TiersResult {
  const fallback = digitalMarketingFallback.tiers.map((tier) => ({
    ...tier,
    features: [...tier.features],
  }));
  if (!Array.isArray(value) || (strict && value.length !== 3 && value.length !== 4)) {
    return strict
      ? { ok: false, error: "Pricing needs 3 or 4 tiers." }
      : { ok: true, tiers: fallback };
  }
  if (!strict && value.length !== 3 && value.length !== 4) {
    return { ok: true, tiers: fallback };
  }
  const seen = new Set<string>();
  const tiers: PricingTier[] = [];
  for (const [index, item] of value.entries()) {
    const row = asRecord(item);
    const name = clip(row?.name, 40);
    const price = clip(row?.price, 32);
    const period = clip(row?.period, 40);
    const features = linesFrom(row?.features, MAX_LINES, 160);
    if (!name || !price || !period || features.length === 0) {
      if (strict) {
        return {
          ok: false,
          error: `Tier ${index + 1} needs a name, a price, a period, and at least one feature.`,
        };
      }
      continue;
    }
    tiers.push({
      id: uniqueId(slugId(row?.id, `tier-${index + 1}`), seen),
      name,
      price,
      period,
      features,
      highlighted: row?.highlighted === true,
    });
  }
  if (tiers.length !== 3 && tiers.length !== 4) {
    return strict
      ? { ok: false, error: "Pricing needs 3 or 4 tiers." }
      : { ok: true, tiers: fallback };
  }
  return { ok: true, tiers: markSingleHighlight(tiers) };
}

export function parseDigitalMarketing(value: unknown): DigitalMarketingContent {
  const base = copyContent(digitalMarketingFallback);
  const row = asRecord(value);
  if (!row) return base;
  const steps = readSteps(row.steps, false);
  const categories = readCategories(row.categories, false);
  const tiers = readTiers(row.tiers, false);
  return {
    heroTitle: clip(row.heroTitle, 160, base.heroTitle),
    heroIntro: clip(row.heroIntro, 600, base.heroIntro),
    metaTitle: clip(row.metaTitle, 70, base.metaTitle),
    metaDescription: clip(row.metaDescription, 165, base.metaDescription),
    storyTitle: clip(row.storyTitle, 140, base.storyTitle),
    storyLead: clip(row.storyLead, 500, base.storyLead),
    steps: steps.ok ? steps.steps : base.steps,
    categories: categories.ok ? categories.categories : base.categories,
    pricingTitle: clip(row.pricingTitle, 140, base.pricingTitle),
    pricingLead: clip(row.pricingLead, 500, base.pricingLead),
    tiers: tiers.ok ? tiers.tiers : base.tiers,
  };
}

export function validateDigitalMarketing(
  value: unknown
): { ok: true; data: DigitalMarketingContent } | Fail {
  const row = asRecord(value);
  if (!row) return { ok: false, error: "Send the page content as JSON." };

  const heroTitle = clip(row.heroTitle, 160);
  const heroIntro = clip(row.heroIntro, 600);
  const metaTitle = clip(row.metaTitle, 70);
  const metaDescription = clip(row.metaDescription, 165);
  const storyTitle = clip(row.storyTitle, 140);
  const storyLead = clip(row.storyLead, 500);
  const pricingTitle = clip(row.pricingTitle, 140);
  const pricingLead = clip(row.pricingLead, 500);

  if (!heroTitle || !heroIntro) {
    return { ok: false, error: "Hero title and intro are required." };
  }
  if (!metaTitle || !metaDescription) {
    return { ok: false, error: "Meta title and description are required." };
  }
  if (!storyTitle || !storyLead) {
    return { ok: false, error: "The story needs a title and a lead." };
  }
  if (!pricingTitle || !pricingLead) {
    return { ok: false, error: "Pricing needs a title and a lead." };
  }

  const steps = readSteps(row.steps, true);
  if (!steps.ok) return steps;
  const categories = readCategories(row.categories, true);
  if (!categories.ok) return categories;
  const tiers = readTiers(row.tiers, true);
  if (!tiers.ok) return tiers;

  return {
    ok: true,
    data: {
      heroTitle,
      heroIntro,
      metaTitle,
      metaDescription,
      storyTitle,
      storyLead,
      steps: steps.steps,
      categories: categories.categories,
      pricingTitle,
      pricingLead,
      tiers: tiers.tiers,
    },
  };
}

export const getDigitalMarketing = cache(async () => {
  const fallback = copyContent(digitalMarketingFallback);
  return databaseOrFallback(async () => {
    const row = await prisma.digitalMarketingPage.findUnique({
      where: { id: DIGITAL_MARKETING_PAGE_ID },
    });
    if (!row) return copyContent(digitalMarketingFallback);
    return parseDigitalMarketing(row);
  }, fallback);
});

export async function loadDigitalMarketingAdmin() {
  let reached = false;
  const fallback = copyContent(digitalMarketingFallback);
  const content = await databaseOrFallback(
    async () => {
      const row = await prisma.digitalMarketingPage.findUnique({
        where: { id: DIGITAL_MARKETING_PAGE_ID },
      });
      reached = true;
      return row ? parseDigitalMarketing(row) : copyContent(digitalMarketingFallback);
    },
    fallback,
    { isolateFailure: true }
  );
  return { content, databaseUnavailable: !reached };
}

import type { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";

import { requireApiAdmin, requireApiSuperAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";
import {
  DEFAULT_SITE_SEO,
  parseSiteSeo,
  SITE_SEO_SETTING_KEY,
} from "@/lib/site-seo";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const setting = await prisma.siteSetting.findUnique({
    where: { key: SITE_SEO_SETTING_KEY },
  });

  return NextResponse.json({ seo: parseSiteSeo(setting?.value) });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiSuperAdmin();
  if (error) return error;

  const body = await request.json().catch(() => ({}));
  const seo = parseSiteSeo({ ...DEFAULT_SITE_SEO, ...body });

  const setting = await prisma.siteSetting.upsert({
    where: { key: SITE_SEO_SETTING_KEY },
    update: { value: seo },
    create: { key: SITE_SEO_SETTING_KEY, value: seo },
  });

  // Keep footer / contact LinkedIn in sync with Site SEO.
  if (seo.linkedInUrl) {
    const social = await prisma.siteSetting.findUnique({
      where: { key: "socialLinks" },
    });
    const list = Array.isArray(social?.value) ? [...(social.value as unknown[])] : [];
    const next = list.map((item) => {
      if (!item || typeof item !== "object") return item;
      const row = item as Record<string, unknown>;
      if (String(row.label || "").toLowerCase() === "linkedin") {
        return { ...row, href: seo.linkedInUrl };
      }
      return item;
    });
    const hasLinkedIn = next.some(
      (item) =>
        item &&
        typeof item === "object" &&
        String((item as { label?: unknown }).label || "").toLowerCase() ===
          "linkedin"
    );
    if (!hasLinkedIn) {
      next.push({
        label: "LinkedIn",
        handle: "venture-visionary-50",
        href: seo.linkedInUrl,
      });
    }
    const value = next as Prisma.InputJsonValue;
    await prisma.siteSetting.upsert({
      where: { key: "socialLinks" },
      update: { value },
      create: { key: "socialLinks", value },
    });
  }

  return NextResponse.json({ seo: parseSiteSeo(setting.value) });
}

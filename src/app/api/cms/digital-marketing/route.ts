import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { requireApiAdmin } from "@/lib/admin-api";
import {
  DIGITAL_MARKETING_PAGE_ID,
  parseDigitalMarketing,
  validateDigitalMarketing,
} from "@/lib/digital-marketing";
import { prisma } from "@/lib/prisma";

function asJson(value: unknown): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

function saveFailure() {
  return NextResponse.json(
    {
      error:
        "The database did not store Business Launch. The public site keeps showing the bundled copy until the connection works and the table exists.",
    },
    { status: 503 }
  );
}

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;

  try {
    const row = await prisma.digitalMarketingPage.findUnique({
      where: { id: DIGITAL_MARKETING_PAGE_ID },
    });
    return NextResponse.json({ content: parseDigitalMarketing(row) });
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? String((error as { code: unknown }).code)
        : "unavailable";
    console.error("[cms/digital-marketing] read failed", code);
    return saveFailure();
  }
}

export async function PATCH(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const body = await request.json().catch(() => null);
  const parsed = validateDigitalMarketing(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const content = parsed.data;
  const data = {
    heroTitle: content.heroTitle,
    heroIntro: content.heroIntro,
    metaTitle: content.metaTitle,
    metaDescription: content.metaDescription,
    storyTitle: content.storyTitle,
    storyLead: content.storyLead,
    steps: asJson(content.steps),
    categories: asJson(content.categories),
    pricingTitle: content.pricingTitle,
    pricingLead: content.pricingLead,
    tiers: asJson(content.tiers),
  };

  try {
    const saved = await prisma.digitalMarketingPage.upsert({
      where: { id: DIGITAL_MARKETING_PAGE_ID },
      update: data,
      create: { id: DIGITAL_MARKETING_PAGE_ID, ...data },
    });
    revalidatePath("/business-launch");
    return NextResponse.json({ content: parseDigitalMarketing(saved) });
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? String((error as { code: unknown }).code)
        : "unavailable";
    console.error("[cms/digital-marketing] save failed", code);
    return saveFailure();
  }
}

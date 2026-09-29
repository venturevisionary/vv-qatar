import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { getBusinessService } from "@/data/business-services";
import { requireApiAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

type StoryTarget = {
  country?: { slug: string } | null;
  serviceSlug?: string | null;
};

function revalidateStories(...targets: Array<StoryTarget | null | undefined>) {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
  revalidatePath("/visa-types");
  revalidatePath("/countries");
  revalidatePath("/countries/[slug]", "page");
  for (const target of targets) {
    if (target?.country?.slug) revalidatePath(`/countries/${target.country.slug}`);
    if (target?.serviceSlug) revalidatePath(`/services/${target.serviceSlug}`);
  }
}

function normalizePillar(value: unknown) {
  return value === "business" ? "business" : "visa";
}

/** Visa stories need a country; business stories need a catalog service. */
function resolveLink(
  pillar: "visa" | "business",
  countryIdRaw: unknown,
  serviceSlugRaw: unknown
) {
  const countryId = String(countryIdRaw || "").trim();
  const serviceSlug = String(serviceSlugRaw || "").trim();

  if (pillar === "visa") {
    if (!countryId) return { error: "Destination country is required for visa stories" };
    return { countryId, serviceSlug: null };
  }

  if (!serviceSlug || !getBusinessService(serviceSlug)) {
    return { error: "Select a valid business service" };
  }
  return { countryId: null, serviceSlug };
}

const targetSelect = {
  serviceSlug: true,
  country: { select: { slug: true } },
} as const;

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const stories = await prisma.successStory.findMany({
    orderBy: { createdAt: "desc" },
    include: { country: true },
    take: 200,
  });
  return NextResponse.json({ stories });
}

export async function POST(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const clientName = String(body.clientName || "").trim();
  const visaType = String(body.visaType || "").trim();
  const title = String(body.title || "").trim();
  const story = String(body.story || "").trim();
  const pillar = normalizePillar(body.pillar);
  const badgeLabel = String(body.badgeLabel || "").trim() || null;

  if (!clientName || !visaType || !title || !story) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const link = resolveLink(pillar, body.countryId, body.serviceSlug);
  if ("error" in link) {
    return NextResponse.json({ error: link.error }, { status: 400 });
  }

  const created = await prisma.successStory.create({
    data: {
      clientName,
      countryId: link.countryId,
      serviceSlug: link.serviceSlug,
      visaType,
      title,
      story,
      pillar,
      badgeLabel,
      image: body.image || null,
      isPublished: Boolean(body.isPublished),
    },
    select: { id: true, ...targetSelect },
  });
  revalidateStories(created);
  return NextResponse.json({ story: created });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const id = String(body.id || "");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const existing = await prisma.successStory.findUnique({
    where: { id },
    select: { pillar: true, countryId: true, ...targetSelect },
  });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const data: Record<string, unknown> = {};
  if (typeof body.isPublished === "boolean") data.isPublished = body.isPublished;
  if (typeof body.title === "string") data.title = body.title.trim();
  if (typeof body.story === "string") data.story = body.story.trim();
  if (typeof body.clientName === "string") data.clientName = body.clientName.trim();
  if (typeof body.visaType === "string") data.visaType = body.visaType.trim();
  if (typeof body.image === "string") data.image = body.image || null;
  if (typeof body.badgeLabel === "string") {
    data.badgeLabel = body.badgeLabel.trim() || null;
  }

  const touchesLink =
    body.pillar !== undefined ||
    body.countryId !== undefined ||
    body.serviceSlug !== undefined;
  if (touchesLink) {
    const pillar =
      body.pillar !== undefined
        ? normalizePillar(body.pillar)
        : normalizePillar(existing.pillar);
    const link = resolveLink(
      pillar,
      body.countryId ?? existing.countryId,
      body.serviceSlug ?? existing.serviceSlug
    );
    if ("error" in link) {
      return NextResponse.json({ error: link.error }, { status: 400 });
    }
    data.pillar = pillar;
    data.countryId = link.countryId;
    data.serviceSlug = link.serviceSlug;
  }

  const story = await prisma.successStory.update({
    where: { id },
    data,
    select: { id: true, ...targetSelect },
  });
  revalidateStories(existing, story);
  return NextResponse.json({ story });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const existing = await prisma.successStory.findUnique({
    where: { id },
    select: targetSelect,
  });
  await prisma.successStory.delete({ where: { id } });
  revalidateStories(existing);
  return NextResponse.json({ ok: true });
}

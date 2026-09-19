import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { requireApiAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

function revalidateStories() {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
}

function normalizePillar(value: unknown) {
  return value === "business" ? "business" : "visa";
}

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
  const countryId = String(body.countryId || "").trim();
  const visaType = String(body.visaType || "").trim();
  const title = String(body.title || "").trim();
  const story = String(body.story || "").trim();
  const pillar = normalizePillar(body.pillar);
  const badgeLabel = String(body.badgeLabel || "").trim() || null;

  if (!clientName || !countryId || !visaType || !title || !story) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const created = await prisma.successStory.create({
    data: {
      clientName,
      countryId,
      visaType,
      title,
      story,
      pillar,
      badgeLabel,
      image: body.image || null,
      isPublished: Boolean(body.isPublished),
    },
  });
  revalidateStories();
  return NextResponse.json({ story: created });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const id = String(body.id || "");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const data: Record<string, unknown> = {};
  if (typeof body.isPublished === "boolean") data.isPublished = body.isPublished;
  if (typeof body.title === "string") data.title = body.title.trim();
  if (typeof body.story === "string") data.story = body.story.trim();
  if (typeof body.clientName === "string") data.clientName = body.clientName.trim();
  if (typeof body.visaType === "string") data.visaType = body.visaType.trim();
  if (typeof body.countryId === "string" && body.countryId) data.countryId = body.countryId;
  if (typeof body.image === "string") data.image = body.image || null;
  if (body.pillar !== undefined) data.pillar = normalizePillar(body.pillar);
  if (typeof body.badgeLabel === "string") {
    data.badgeLabel = body.badgeLabel.trim() || null;
  }

  const story = await prisma.successStory.update({ where: { id }, data });
  revalidateStories();
  return NextResponse.json({ story });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.successStory.delete({ where: { id } });
  revalidateStories();
  return NextResponse.json({ ok: true });
}

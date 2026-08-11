import { NextResponse } from "next/server";

import { requireApiAdmin, slugify } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const items = await prisma.pageContent.findMany({ orderBy: { slug: "asc" } });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const body = await request.json();
  const title = String(body.title || "").trim();
  const eyebrow = String(body.eyebrow || "").trim() || "Page";
  const description = String(body.description || "").trim();
  if (!title || !description) {
    return NextResponse.json({ error: "Title and description required" }, { status: 400 });
  }

  const requestedSlug = String(body.slug || "").trim();
  const base = slugify(requestedSlug || title) || `page-${Date.now()}`;
  let slug = base;
  let i = 1;
  while (await prisma.pageContent.findUnique({ where: { slug } })) {
    slug = `${base}-${i++}`;
  }

  const item = await prisma.pageContent.create({
    data: {
      slug,
      eyebrow,
      title,
      description,
      heroImage: body.heroImage || null,
      heroAlt: body.heroAlt || null,
      isPublished: body.isPublished !== false,
    },
  });

  return NextResponse.json({ item });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const id = String(body.id || "");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const data: Record<string, unknown> = {};
  if (typeof body.eyebrow === "string") data.eyebrow = body.eyebrow.trim();
  if (typeof body.title === "string") data.title = body.title.trim();
  if (typeof body.description === "string") data.description = body.description.trim();
  if (typeof body.heroImage === "string") data.heroImage = body.heroImage || null;
  if (typeof body.heroAlt === "string") data.heroAlt = body.heroAlt || null;
  if (typeof body.isPublished === "boolean") data.isPublished = body.isPublished;

  const item = await prisma.pageContent.update({ where: { id }, data });
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.pageContent.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

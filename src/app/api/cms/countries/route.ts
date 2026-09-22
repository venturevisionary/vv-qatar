import { NextResponse } from "next/server";

import { requireApiAdmin, slugify } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const items = await prisma.country.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const name = String(body.name || "").trim();
  const overview = String(body.overview || "").trim();
  const visaRequirements = String(body.visaRequirements || "").trim();
  if (!name || !overview || !visaRequirements) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const base = slugify(name) || `country-${Date.now()}`;
  let slug = base;
  let i = 1;
  while (await prisma.country.findUnique({ where: { slug } })) slug = `${base}-${i++}`;

  const item = await prisma.country.create({
    data: {
      name,
      slug,
      overview,
      visaRequirements,
      capital: body.capital || null,
      region: body.region || null,
      flagImage: body.flagImage || null,
      heroImage: body.heroImage || null,
      imageLabel: body.imageLabel || null,
      processingTime: body.processingTime || null,
      isPopular: Boolean(body.isPopular),
      order: Number(body.order || 0),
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
  if (typeof body.isPopular === "boolean") data.isPopular = body.isPopular;
  if (typeof body.name === "string") data.name = body.name.trim();
  if (typeof body.overview === "string") data.overview = body.overview.trim();
  if (typeof body.visaRequirements === "string") {
    data.visaRequirements = body.visaRequirements.trim();
  }
  if (typeof body.capital === "string") data.capital = body.capital || null;
  if (typeof body.region === "string") data.region = body.region || null;
  if (typeof body.flagImage === "string") data.flagImage = body.flagImage || null;
  if (typeof body.heroImage === "string") data.heroImage = body.heroImage || null;
  if (typeof body.processingTime === "string") data.processingTime = body.processingTime || null;
  if (body.order !== undefined) data.order = Number(body.order || 0);

  const item = await prisma.country.update({ where: { id }, data });
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.country.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

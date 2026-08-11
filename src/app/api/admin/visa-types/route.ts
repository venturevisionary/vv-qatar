import { NextResponse } from "next/server";

import { requireApiAdmin, slugify } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const items = await prisma.visaType.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const name = String(body.name || "").trim();
  const description = String(body.description || "").trim();
  if (!name || !description) {
    return NextResponse.json({ error: "Name and description required" }, { status: 400 });
  }
  const base = slugify(name) || `visa-${Date.now()}`;
  let slug = base;
  let i = 1;
  while (await prisma.visaType.findUnique({ where: { slug } })) slug = `${base}-${i++}`;

  const item = await prisma.visaType.create({
    data: {
      name,
      slug,
      description,
      summary: body.summary || null,
      image: body.image || null,
      icon: body.icon || null,
      processingTime: body.processingTime || null,
      isActive: body.isActive !== false,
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
  if (typeof body.isActive === "boolean") data.isActive = body.isActive;
  if (typeof body.isPublished === "boolean") data.isActive = body.isPublished;
  if (typeof body.name === "string") data.name = body.name.trim();
  if (typeof body.description === "string") data.description = body.description.trim();
  if (typeof body.summary === "string") data.summary = body.summary || null;
  if (typeof body.processingTime === "string") data.processingTime = body.processingTime || null;
  if (typeof body.icon === "string") data.icon = body.icon || null;
  if (typeof body.image === "string") data.image = body.image || null;
  if (body.order !== undefined) data.order = Number(body.order || 0);

  const item = await prisma.visaType.update({ where: { id }, data });
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.visaType.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

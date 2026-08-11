import { NextResponse } from "next/server";

import { requireApiAdmin, slugify } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const items = await prisma.service.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const title = String(body.title || "").trim();
  const shortDesc = String(body.shortDesc || "").trim();
  const content = String(body.content || "").trim();
  if (!title || !shortDesc || !content) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const base = slugify(title) || `service-${Date.now()}`;
  let slug = base;
  let i = 1;
  while (await prisma.service.findUnique({ where: { slug } })) slug = `${base}-${i++}`;

  const item = await prisma.service.create({
    data: {
      title,
      slug,
      shortDesc,
      content,
      image: body.image || null,
      icon: body.icon || null,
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
  if (typeof body.title === "string") data.title = body.title.trim();
  if (typeof body.shortDesc === "string") data.shortDesc = body.shortDesc.trim();
  if (typeof body.content === "string") data.content = body.content.trim();
  if (typeof body.icon === "string") data.icon = body.icon || null;
  if (typeof body.image === "string") data.image = body.image || null;
  if (body.order !== undefined) data.order = Number(body.order || 0);

  const item = await prisma.service.update({ where: { id }, data });
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.service.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

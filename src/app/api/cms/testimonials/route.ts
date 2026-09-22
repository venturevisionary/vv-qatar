import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { requireApiAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

function revalidateReviews() {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
}

function normalizePillar(value: unknown) {
  if (value === "visa" || value === "business") return value;
  return "general";
}

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const items = await prisma.testimonial.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const clientName = String(body.clientName || "").trim();
  const message = String(body.message || "").trim();
  const rating = Number(body.rating || 5);

  if (!clientName || !message) {
    return NextResponse.json({ error: "Name and message required" }, { status: 400 });
  }

  const item = await prisma.testimonial.create({
    data: {
      clientName,
      message,
      role: body.role || null,
      clientImage: body.clientImage || null,
      rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, rating)) : 5,
      pillar: normalizePillar(body.pillar),
      isPublished: Boolean(body.isPublished),
    },
  });
  revalidateReviews();
  return NextResponse.json({ item });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const id = String(body.id || "");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const data: Record<string, unknown> = {};
  if (typeof body.isPublished === "boolean") data.isPublished = body.isPublished;
  if (typeof body.message === "string") data.message = body.message.trim();
  if (typeof body.clientName === "string") data.clientName = body.clientName.trim();
  if (typeof body.role === "string") data.role = body.role || null;
  if (typeof body.clientImage === "string") data.clientImage = body.clientImage || null;
  if (body.pillar !== undefined) data.pillar = normalizePillar(body.pillar);
  if (body.rating !== undefined) {
    const rating = Number(body.rating);
    if (Number.isFinite(rating)) data.rating = Math.min(5, Math.max(1, rating));
  }

  const item = await prisma.testimonial.update({ where: { id }, data });
  revalidateReviews();
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.testimonial.delete({ where: { id } });
  revalidateReviews();
  return NextResponse.json({ ok: true });
}

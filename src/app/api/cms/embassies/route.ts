import { NextResponse } from "next/server";

import { requireApiAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const items = await prisma.embassy.findMany({
    include: { country: true },
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const body = await request.json();
  const countryId = String(body.countryId || "").trim();
  const name = String(body.name || "").trim();
  const address = String(body.address || "").trim();
  if (!countryId || !name || !address) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const item = await prisma.embassy.create({
    data: {
      countryId,
      name,
      address,
      phone: body.phone || null,
      email: body.email || null,
      website: body.website || null,
      mapUrl: body.mapUrl || null,
      workingHours: body.workingHours || null,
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
  if (typeof body.name === "string") data.name = body.name.trim();
  if (typeof body.address === "string") data.address = body.address.trim();
  if (typeof body.phone === "string") data.phone = body.phone || null;
  if (typeof body.email === "string") data.email = body.email || null;
  if (typeof body.website === "string") data.website = body.website || null;
  if (typeof body.mapUrl === "string") data.mapUrl = body.mapUrl || null;
  if (typeof body.workingHours === "string") data.workingHours = body.workingHours || null;

  const item = await prisma.embassy.update({ where: { id }, data });
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.embassy.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

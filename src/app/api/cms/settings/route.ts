import { NextResponse } from "next/server";

import { requireApiAdmin, requireApiSuperAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const [settings, offices] = await Promise.all([
    prisma.siteSetting.findMany({ orderBy: { key: "asc" } }),
    prisma.officeLocation.findMany({ orderBy: { order: "asc" } }),
  ]);

  return NextResponse.json({ settings, offices });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiSuperAdmin();
  if (error) return error;

  const body = await request.json();
  const key = String(body.key || "").trim();
  if (!key) return NextResponse.json({ error: "Missing key" }, { status: 400 });

  const setting = await prisma.siteSetting.upsert({
    where: { key },
    update: { value: body.value ?? {} },
    create: { key, value: body.value ?? {} },
  });

  return NextResponse.json({ setting });
}

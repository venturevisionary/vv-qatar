import { NextResponse } from "next/server";

import { requireApiSuperAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiSuperAdmin();
  if (error) return error;

  const admins = await prisma.adminUser.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ admins });
}

export async function DELETE(request: Request) {
  const auth = await requireApiSuperAdmin();
  if (auth.error) return auth.error;

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  if (id === auth.session?.user.id) {
    return NextResponse.json(
      { error: "You cannot delete your own account" },
      { status: 400 }
    );
  }

  const count = await prisma.adminUser.count();
  if (count <= 1) {
    return NextResponse.json(
      { error: "Cannot delete the last admin account" },
      { status: 400 }
    );
  }

  await prisma.adminUser.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

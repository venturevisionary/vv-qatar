import { NextResponse } from "next/server";

import { requireApiAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const [contacts, eligibility, callbacks, newsletter] = await Promise.all([
    prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    prisma.eligibilitySubmission.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
    prisma.callbackRequest.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    prisma.newsletterSubscriber.findMany({
      orderBy: { subscribedAt: "desc" },
      take: 200,
    }),
  ]);

  return NextResponse.json({ contacts, eligibility, callbacks, newsletter });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const body = await request.json();
  const { id, kind, status } = body as {
    id?: string;
    kind?: "contact" | "eligibility" | "callback";
    status?: "NEW" | "CONTACTED" | "CONVERTED" | "CLOSED";
  };

  if (!id || !kind || !status) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  if (kind === "contact") {
    await prisma.contactInquiry.update({ where: { id }, data: { status } });
  } else if (kind === "eligibility") {
    await prisma.eligibilitySubmission.update({ where: { id }, data: { status } });
  } else {
    await prisma.callbackRequest.update({ where: { id }, data: { status } });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const id = new URL(request.url).searchParams.get("id");
  const kind = new URL(request.url).searchParams.get("kind");

  if (!id || !kind) {
    return NextResponse.json({ error: "Missing id/kind" }, { status: 400 });
  }

  if (kind === "contact") {
    await prisma.contactInquiry.delete({ where: { id } });
  } else if (kind === "eligibility") {
    await prisma.eligibilitySubmission.delete({ where: { id } });
  } else if (kind === "callback") {
    await prisma.callbackRequest.delete({ where: { id } });
  } else if (kind === "newsletter") {
    await prisma.newsletterSubscriber.delete({ where: { id } });
  } else {
    return NextResponse.json({ error: "Invalid kind" }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

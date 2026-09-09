import { NextResponse } from "next/server";

import { requireApiAdmin, slugify } from "@/lib/admin-api";
import { parseBlogLinks } from "@/lib/blog-links";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const posts = await prisma.blogPost.findMany({
    orderBy: { updatedAt: "desc" },
    include: { category: true },
    take: 200,
  });

  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  const body = await request.json();
  const title = String(body.title || "").trim();
  const content = String(body.content || "").trim();

  if (!title || !content) {
    return NextResponse.json({ error: "Title and content required" }, { status: 400 });
  }

  const baseSlug = slugify(title) || `post-${Date.now()}`;
  let slug = baseSlug;
  let i = 1;
  while (await prisma.blogPost.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${i++}`;
  }

  const post = await prisma.blogPost.create({
    data: {
      title,
      slug,
      content,
      coverImage: body.coverImage || null,
      tags: Array.isArray(body.tags) ? body.tags : [],
      links: parseBlogLinks(body.links),
      isPublished: Boolean(body.isPublished),
      publishedAt: body.isPublished ? new Date() : null,
      authorId: auth.session?.user.id,
    },
  });

  return NextResponse.json({ post });
}

export async function PATCH(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const body = await request.json();
  const id = String(body.id || "");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const data: Record<string, unknown> = {};
  if (typeof body.isPublished === "boolean") {
    data.isPublished = body.isPublished;
    data.publishedAt = body.isPublished ? new Date() : null;
  }
  if (typeof body.title === "string") data.title = body.title.trim();
  if (typeof body.content === "string") data.content = body.content.trim();
  if (typeof body.coverImage === "string") data.coverImage = body.coverImage || null;
  if (body.links !== undefined) data.links = parseBlogLinks(body.links);

  const post = await prisma.blogPost.update({ where: { id }, data });
  return NextResponse.json({ post });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await prisma.blogPost.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

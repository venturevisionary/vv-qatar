import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { requireApiAdmin, slugify } from "@/lib/admin-api";
import {
  blogCategorySlug,
  getBlogPillar,
  legacySlugsForPillar,
  normalizeBlogCategoryName,
} from "@/lib/blog-categories";
import { parseBlogLinks } from "@/lib/blog-links";
import { normalizeBlogPublisher } from "@/lib/blog-publishers";
import { prisma } from "@/lib/prisma";

function revalidateBlog(slug?: string | null) {
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/");
}

/** Resolve Visa / Business / any custom category name into a BlogCategory id. */
async function resolveCategoryId(raw?: unknown) {
  const name = normalizeBlogCategoryName(String(raw || ""));
  if (!name) return null;

  const slug = blogCategorySlug(name);
  const pillar = getBlogPillar(name);

  const existing = await prisma.blogCategory.findUnique({ where: { slug } });
  if (existing) {
    if (existing.name !== name) {
      await prisma.blogCategory.update({
        where: { id: existing.id },
        data: { name },
      });
    }
    return existing.id;
  }

  // Reuse legacy pillar rows (e.g. visa-consultancy → visa-blog)
  if (pillar) {
    const legacy = await prisma.blogCategory.findFirst({
      where: { slug: { in: legacySlugsForPillar(pillar) } },
      orderBy: { createdAt: "asc" },
    });
    if (legacy) {
      await prisma.blogCategory.update({
        where: { id: legacy.id },
        data: { name, slug },
      });
      return legacy.id;
    }
  }

  const created = await prisma.blogCategory.create({
    data: { name, slug },
  });
  return created.id;
}

export async function GET(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const id = new URL(request.url).searchParams.get("id");
  if (id) {
    const post = await prisma.blogPost.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!post) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ post });
  }

  const posts = await prisma.blogPost.findMany({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      coverImage: true,
      isPublished: true,
      publishedBy: true,
      links: true,
      updatedAt: true,
      category: { select: { id: true, name: true, slug: true } },
    },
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
  const categoryName = normalizeBlogCategoryName(
    String(body.category || body.categoryName || "")
  );

  if (!title || !content) {
    return NextResponse.json({ error: "Title and content required" }, { status: 400 });
  }

  if (!categoryName) {
    return NextResponse.json(
      { error: "Category is required — pick Visa Blog, Business Blog, or Custom" },
      { status: 400 }
    );
  }

  const baseSlug = slugify(title) || `post-${Date.now()}`;
  let slug = baseSlug;
  let i = 1;
  while (await prisma.blogPost.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${i++}`;
  }

  const categoryId = await resolveCategoryId(categoryName);
  const metaTitle =
    typeof body.metaTitle === "string" ? body.metaTitle.trim() || null : null;
  const metaDesc =
    typeof body.metaDesc === "string" ? body.metaDesc.trim() || null : null;
  const h1 = typeof body.h1 === "string" ? body.h1.trim() || null : null;

  const post = await prisma.blogPost.create({
    data: {
      title,
      h1,
      slug,
      content,
      coverImage:
        typeof body.coverImage === "string"
          ? body.coverImage.trim() || null
          : body.coverImage || null,
      tags: Array.isArray(body.tags) ? body.tags : [],
      links: parseBlogLinks(body.links),
      metaTitle,
      metaDesc,
      isPublished: Boolean(body.isPublished),
      publishedAt: body.isPublished ? new Date() : null,
      publishedBy: normalizeBlogPublisher(body.publishedBy),
      authorId: auth.session?.user.id,
      categoryId,
    },
    include: { category: true },
  });

  revalidateBlog(post.slug);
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
    // Keep the original publish date when an already-live post is edited.
    const existing = await prisma.blogPost.findUnique({
      where: { id },
      select: { isPublished: true, publishedAt: true },
    });
    if (body.isPublished && !(existing?.isPublished && existing.publishedAt)) {
      data.publishedAt = new Date();
    } else if (!body.isPublished) {
      data.publishedAt = null;
    }
  }
  if (typeof body.title === "string") data.title = body.title.trim();
  if (typeof body.h1 === "string") data.h1 = body.h1.trim() || null;
  if (typeof body.content === "string") data.content = body.content.trim();
  if (typeof body.coverImage === "string") {
    data.coverImage = body.coverImage.trim() || null;
  }
  if (body.links !== undefined) data.links = parseBlogLinks(body.links);
  if (typeof body.metaTitle === "string") {
    data.metaTitle = body.metaTitle.trim() || null;
  }
  if (typeof body.metaDesc === "string") {
    data.metaDesc = body.metaDesc.trim() || null;
  }
  if (body.publishedBy !== undefined) {
    data.publishedBy = normalizeBlogPublisher(body.publishedBy);
  }

  if (body.category !== undefined || body.categoryName !== undefined) {
    const categoryName = normalizeBlogCategoryName(
      String(body.category || body.categoryName || "")
    );
    if (!categoryName) {
      return NextResponse.json(
        {
          error:
            "Category is required — pick Visa Blog, Business Blog, or Custom",
        },
        { status: 400 }
      );
    }
    data.categoryId = await resolveCategoryId(categoryName);
  }

  const post = await prisma.blogPost.update({
    where: { id },
    data,
    include: { category: true },
  });
  revalidateBlog(post.slug);
  return NextResponse.json({ post });
}

export async function DELETE(request: Request) {
  const { error } = await requireApiAdmin();
  if (error) return error;

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const existing = await prisma.blogPost.findUnique({
    where: { id },
    select: { slug: true },
  });
  await prisma.blogPost.delete({ where: { id } });
  revalidateBlog(existing?.slug);
  return NextResponse.json({ ok: true });
}

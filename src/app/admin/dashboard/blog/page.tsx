import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import {
  BLOG_PILLARS,
  getBlogPillar,
  normalizeBlogCategoryName,
} from "@/lib/blog-categories";
import { BLOG_PUBLISHERS, DEFAULT_BLOG_PUBLISHER } from "@/lib/blog-publishers";
import { prisma } from "@/lib/prisma";

export default async function AdminBlogPage() {
  await requireAdminSession();

  // Ensure Visa Blog + Business Blog pillars always exist.
  await Promise.all(
    BLOG_PILLARS.map((pillar) =>
      prisma.blogCategory.upsert({
        where: { slug: pillar.slug },
        update: { name: pillar.label },
        create: { name: pillar.label, slug: pillar.slug },
      })
    )
  );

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
      category: { select: { name: true } },
    },
    take: 100,
  });

  const fields = [
    {
      name: "title",
      label: "Post title (cards / listings)",
      required: true,
      hint: "Used in blog cards and admin lists. Not the SEO title and not necessarily the H1.",
    },
    {
      name: "h1",
      label: "H1 — page headline",
      type: "text" as const,
      placeholder: "Visible H1 on the article page",
      hint: "On-page H1 only. Keep this separate from SEO title. Do not put the H1 inside the content editor.",
    },
    {
      name: "metaTitle",
      label: "SEO title",
      type: "text" as const,
      placeholder: "Google SERP title (≈30–60 characters)",
      hint: "Shown in Google / browser tab. Separate from H1. Leave empty to fall back to the post title.",
    },
    {
      name: "metaDesc",
      label: "Meta description",
      type: "textarea" as const,
      placeholder:
        "Keyword + benefit + soft next step — aim for 120–160 characters (ideal ≈155)",
      hint: "Format: primary keyword + clear benefit + soft CTA. Keep 120–160 characters for best SERP display.",
    },
    {
      name: "category",
      label: "Category",
      type: "blog-category" as const,
      required: true,
    },
    {
      name: "coverImage",
      label: "Cover image (optional)",
      type: "image" as const,
      placeholder: "Leave empty for a text-only post — no default image",
    },
    {
      name: "content",
      label: "Article content",
      type: "richtext" as const,
      required: true,
      hint: "Body copy only — start with H2/H3 sections. Do not add another H1 here; set H1 in the field above.",
    },
    { name: "links", label: "Useful links", type: "links" as const },
    {
      name: "publishedBy",
      label: "Published by",
      type: "select" as const,
      required: true,
      defaultValue: DEFAULT_BLOG_PUBLISHER,
      options: BLOG_PUBLISHERS.map((option) => ({ value: option, label: option })),
    },
    { name: "isPublished", label: "Published", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Blog / Insights"
        description="Visa Blog picks a visa pathway, Business Blog picks a service (by category), or use Custom for any name."
      />

      <AdminCreateFormCard
        title="Create blog post"
        description="Set H1 and SEO title separately. Meta description should be 120–160 characters. Body content must not contain a second H1."
        endpoint="/api/cms/blog"
        submitLabel="Create post"
        fields={fields}
      />

      <AdminPanel title="All posts">
        <div className="overflow-x-auto rounded-xl border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Published by</th>
                <th className="px-4 py-3">Cover</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => {
                const categoryName = normalizeBlogCategoryName(
                  post.category?.name ?? ""
                ) || "Uncategorized";
                const pillar = getBlogPillar(categoryName);
                return (
                  <tr key={post.id} className="border-t border-[#073646]/8">
                    <td className="px-4 py-3 font-medium">{post.title}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          pillar === "visa"
                            ? "bg-[#087d8c]/12 text-[#087d8c]"
                            : pillar === "business"
                              ? "bg-[#d4af37]/20 text-[#073646]"
                              : "bg-[#edf4f6] text-[#073646]"
                        }`}
                      >
                        {categoryName}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-[#073646]">
                      {post.publishedBy || DEFAULT_BLOG_PUBLISHER}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {post.coverImage ? "Yes" : "None"}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{post.slug}</td>
                    <td className="px-4 py-3">
                      <TogglePublishButton
                        endpoint="/api/cms/blog"
                        id={post.id}
                        published={post.isPublished}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <AdminEditButton
                          endpoint="/api/cms/blog"
                          id={post.id}
                          title={post.title}
                          fields={fields}
                          fetchOnOpen
                          initialValues={{
                            title: post.title,
                            h1: "",
                            category:
                              categoryName === "Uncategorized"
                                ? "Visa Blog"
                                : categoryName,
                            coverImage: post.coverImage ?? "",
                            links: JSON.stringify(post.links ?? []),
                            metaTitle: "",
                            metaDesc: "",
                            publishedBy: post.publishedBy || DEFAULT_BLOG_PUBLISHER,
                            isPublished: post.isPublished,
                          }}
                        />
                        <DeleteButton endpoint="/api/cms/blog" id={post.id} />
                      </div>
                    </td>
                  </tr>
                );
              })}
              {posts.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={7}>
                    No blog posts yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </AdminPanel>
    </div>
  );
}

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
      links: true,
      category: { select: { name: true } },
    },
    take: 100,
  });

  const fields = [
    { name: "title", label: "Title", required: true },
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
    { name: "content", label: "Content", type: "richtext" as const, required: true },
    { name: "links", label: "Useful links", type: "links" as const },
    { name: "isPublished", label: "Published", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Blog / Insights"
        description="Publish Visa Blog, Business Blog, or any custom category. Cover images are optional."
      />

      <AdminCreateFormCard
        title="Create blog post"
        description="Choose Visa Blog or Business Blog, or Custom to type your own category. Skip the image if you want a text-first post."
        endpoint="/api/admin/blog"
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
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {post.coverImage ? "Yes" : "None"}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{post.slug}</td>
                    <td className="px-4 py-3">
                      <TogglePublishButton
                        endpoint="/api/admin/blog"
                        id={post.id}
                        published={post.isPublished}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <AdminEditButton
                          endpoint="/api/admin/blog"
                          id={post.id}
                          title={post.title}
                          fields={fields}
                          fetchOnOpen
                          initialValues={{
                            title: post.title,
                            category:
                              categoryName === "Uncategorized"
                                ? "Visa Blog"
                                : categoryName,
                            coverImage: post.coverImage ?? "",
                            links: JSON.stringify(post.links ?? []),
                            isPublished: post.isPublished,
                          }}
                        />
                        <DeleteButton endpoint="/api/admin/blog" id={post.id} />
                      </div>
                    </td>
                  </tr>
                );
              })}
              {posts.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={6}>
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

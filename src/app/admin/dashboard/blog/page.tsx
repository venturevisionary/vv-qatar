import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminBlogPage() {
  await requireAdminSession();
  const posts = await prisma.blogPost.findMany({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      coverImage: true,
      isPublished: true,
      links: true,
    },
    take: 100,
  });

  const fields = [
    { name: "title", label: "Title", required: true },
    { name: "coverImage", label: "Cover image", type: "image" as const },
    { name: "content", label: "Content", type: "richtext" as const, required: true },
    { name: "links", label: "Useful links", type: "links" as const },
    { name: "isPublished", label: "Published", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Blog / News"
        description="Write, edit, and publish posts. Cover images upload through ImgBB."
      />

      <AdminCreateFormCard
        title="Create blog post"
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
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{post.title}</td>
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
                          coverImage: post.coverImage,
                          links: JSON.stringify(post.links ?? []),
                          isPublished: post.isPublished,
                        }}
                      />
                      <DeleteButton endpoint="/api/admin/blog" id={post.id} />
                    </div>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={4}>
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

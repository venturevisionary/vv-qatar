import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminPagesPage() {
  await requireAdminSession();
  const pages = await prisma.pageContent.findMany({
    orderBy: { updatedAt: "desc" },
    take: 100,
  });

  const fields = [
    { name: "title", label: "Title", required: true },
    { name: "eyebrow", label: "Eyebrow" },
    { name: "slug", label: "Slug (create only)" },
    { name: "description", label: "Description", type: "richtext" as const, required: true },
    { name: "heroImage", label: "Hero image", type: "image" as const },
    { name: "heroAlt", label: "Hero alt text" },
    { name: "isPublished", label: "Published", type: "checkbox" as const },
  ];

  const editFields = fields.filter((f) => f.name !== "slug");

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="CMS Pages"
        description="Edit page heroes and intro copy for public routes (home, services, blog…)."
      />

      <AdminCreateFormCard title="Create page" endpoint="/api/admin/pages" fields={fields} />

      <AdminPanel title="All pages">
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
              {pages.map((page) => (
                <tr key={page.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{page.title}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{page.slug}</td>
                  <td className="px-4 py-3">
                    <TogglePublishButton
                      endpoint="/api/admin/pages"
                      id={page.id}
                      published={page.isPublished}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <AdminEditButton
                        endpoint="/api/admin/pages"
                        id={page.id}
                        title={page.title}
                        fields={editFields}
                        initialValues={{
                          title: page.title,
                          eyebrow: page.eyebrow,
                          description: page.description,
                          heroImage: page.heroImage,
                          heroAlt: page.heroAlt,
                          isPublished: page.isPublished,
                        }}
                      />
                      <DeleteButton endpoint="/api/admin/pages" id={page.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminPanel>
    </div>
  );
}

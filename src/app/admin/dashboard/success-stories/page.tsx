import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminSuccessStoriesPage() {
  await requireAdminSession();
  const [stories, countries] = await Promise.all([
    prisma.successStory.findMany({
      orderBy: { createdAt: "desc" },
      include: { country: true },
      take: 100,
    }),
    prisma.country.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  const countryOptions = countries.map((c) => ({ value: c.id, label: c.name }));
  const fields = [
    { name: "clientName", label: "Client name", required: true },
    { name: "visaType", label: "Visa type", required: true },
    { name: "title", label: "Title", required: true },
    {
      name: "countryId",
      label: "Country",
      type: "select" as const,
      required: true,
      options: countryOptions,
    },
    { name: "image", label: "Story image", type: "image" as const },
    { name: "story", label: "Story", type: "richtext" as const, required: true },
    { name: "isPublished", label: "Published", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Success Stories"
        description="Create, edit, and publish client journeys for the homepage gallery. Upload images via ImgBB."
      />

      <AdminCreateFormCard
        title="Add success story"
        description="New stories stay draft until you publish."
        endpoint="/api/admin/success-stories"
        fields={fields}
      />

      <AdminPanel title="All stories">
        <div className="overflow-x-auto rounded-xl border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Visa</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stories.map((story) => (
                <tr key={story.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{story.clientName}</td>
                  <td className="px-4 py-3">{story.country.name}</td>
                  <td className="px-4 py-3">{story.visaType}</td>
                  <td className="px-4 py-3">
                    <TogglePublishButton
                      endpoint="/api/admin/success-stories"
                      id={story.id}
                      published={story.isPublished}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <AdminEditButton
                        endpoint="/api/admin/success-stories"
                        id={story.id}
                        title={story.clientName}
                        fields={fields}
                        initialValues={{
                          clientName: story.clientName,
                          visaType: story.visaType,
                          title: story.title,
                          countryId: story.countryId,
                          image: story.image,
                          story: story.story,
                          isPublished: story.isPublished,
                        }}
                      />
                      <DeleteButton endpoint="/api/admin/success-stories" id={story.id} />
                    </div>
                  </td>
                </tr>
              ))}
              {stories.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={5}>
                    No success stories yet.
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

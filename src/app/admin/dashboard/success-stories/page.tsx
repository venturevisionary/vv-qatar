import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import {
  businessServiceCategories,
  businessServices,
  getBusinessService,
} from "@/data/business-services";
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
      select: {
        id: true,
        name: true,
        isoCode: true,
        region: true,
        flagImage: true,
      },
    }),
  ]);

  const countryOptions = countries.map((c) => ({
    value: c.id,
    label: c.name,
    region: c.region ?? undefined,
    flagImage:
      c.flagImage ||
      (c.isoCode
        ? `https://flagcdn.com/w80/${c.isoCode.toLowerCase()}.png`
        : "https://flagcdn.com/w80/un.png"),
  }));

  const serviceOptions = businessServiceCategories.flatMap((category) =>
    businessServices
      .filter((service) => service.category === category.id)
      .map((service) => ({
        value: service.slug,
        label: service.title,
        group: category.label,
      }))
  );

  const fields = [
    { name: "clientName", label: "Client name", required: true },
    {
      name: "pillar",
      label: "Category",
      type: "select" as const,
      required: true,
      defaultValue: "visa",
      options: [
        { value: "visa", label: "Visa Consultancy" },
        { value: "business", label: "Business Consultancy" },
      ],
    },
    {
      name: "badgeLabel",
      label: "Badge text",
      placeholder: "e.g. Visa approved / Setup complete",
    },
    {
      name: "visaType",
      label: "Outcome / service type",
      required: true,
      placeholder: "e.g. Student Visa or LLC Formation",
    },
    { name: "title", label: "Story title", required: true },
    {
      name: "countryId",
      label: "Destination country",
      type: "country" as const,
      required: true,
      placeholder: "Search Canada, UK, Qatar…",
      countryOptions,
      showWhen: { field: "pillar", equals: "visa" },
    },
    {
      name: "serviceSlug",
      label: "Business service",
      type: "select" as const,
      required: true,
      placeholder: "Select a business service…",
      options: serviceOptions,
      showWhen: { field: "pillar", equals: "business" },
    },
    { name: "image", label: "Client / story image", type: "image" as const },
    {
      name: "story",
      label: "Short story",
      type: "richtext" as const,
      required: true,
    },
    { name: "isPublished", label: "Published", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Success Stories"
        description="Visa stories link to a destination country; business stories link to a business service. Published stories also appear on the homepage."
      />

      <AdminCreateFormCard
        title="Add success story"
        description="Choose Visa Consultancy to pick the destination country, or Business Consultancy to pick the service page it should appear under."
        endpoint="/api/cms/success-stories"
        fields={fields}
      />

      <AdminPanel title="All stories">
        <div className="overflow-x-auto rounded-xl border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Country / Service</th>
                <th className="px-4 py-3">Outcome</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stories.map((story) => (
                <tr key={story.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{story.clientName}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        story.pillar === "business"
                          ? "bg-[#d4af37]/20 text-[#073646]"
                          : "bg-[#087d8c]/12 text-[#087d8c]"
                      }`}
                    >
                      {story.pillar === "business" ? "Business" : "Visa"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {story.pillar === "business"
                      ? (story.serviceSlug &&
                          getBusinessService(story.serviceSlug)?.title) ||
                        ", "
                      : story.country?.name || ", "}
                  </td>
                  <td className="px-4 py-3">{story.visaType}</td>
                  <td className="px-4 py-3">
                    <TogglePublishButton
                      endpoint="/api/cms/success-stories"
                      id={story.id}
                      published={story.isPublished}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <AdminEditButton
                        endpoint="/api/cms/success-stories"
                        id={story.id}
                        title={story.clientName}
                        fields={fields}
                        initialValues={{
                          clientName: story.clientName,
                          pillar: story.pillar || "visa",
                          badgeLabel: story.badgeLabel ?? "",
                          visaType: story.visaType,
                          title: story.title,
                          countryId: story.countryId ?? "",
                          serviceSlug: story.serviceSlug ?? "",
                          image: story.image,
                          story: story.story,
                          isPublished: story.isPublished,
                        }}
                      />
                      <DeleteButton
                        endpoint="/api/cms/success-stories"
                        id={story.id}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {stories.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={6}>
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

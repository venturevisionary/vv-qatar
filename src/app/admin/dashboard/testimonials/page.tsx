import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminTestimonialsPage() {
  await requireAdminSession();
  const items = await prisma.testimonial.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const fields = [
    { name: "clientName", label: "Client name", required: true },
    { name: "role", label: "Role / visa note" },
    { name: "rating", label: "Rating (1-5)", type: "number" as const },
    { name: "clientImage", label: "Client photo", type: "image" as const },
    { name: "message", label: "Message", type: "richtext" as const, required: true },
    { name: "isPublished", label: "Published", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Testimonials"
        description="Edit client feedback shown on the homepage."
      />

      <AdminCreateFormCard title="Add testimonial" endpoint="/api/admin/testimonials" fields={fields} />

      <AdminPanel title="All testimonials">
        <div className="overflow-x-auto rounded-xl border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{item.clientName}</td>
                  <td className="px-4 py-3">{item.rating}/5</td>
                  <td className="max-w-md truncate px-4 py-3 text-slate-600">{item.message}</td>
                  <td className="px-4 py-3">
                    <TogglePublishButton
                      endpoint="/api/admin/testimonials"
                      id={item.id}
                      published={item.isPublished}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <AdminEditButton
                        endpoint="/api/admin/testimonials"
                        id={item.id}
                        title={item.clientName}
                        fields={fields}
                        initialValues={{
                          clientName: item.clientName,
                          role: item.role,
                          rating: item.rating,
                          clientImage: item.clientImage,
                          message: item.message,
                          isPublished: item.isPublished,
                        }}
                      />
                      <DeleteButton endpoint="/api/admin/testimonials" id={item.id} />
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

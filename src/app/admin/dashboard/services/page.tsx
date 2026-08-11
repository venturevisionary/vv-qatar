import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminServicesPage() {
  await requireAdminSession();
  const services = await prisma.service.findMany({
    orderBy: { order: "asc" },
    take: 100,
  });

  const fields = [
    { name: "title", label: "Title", required: true },
    { name: "shortDesc", label: "Short description", required: true },
    { name: "content", label: "Full content", type: "richtext" as const, required: true },
    { name: "icon", label: "Icon key / emoji" },
    { name: "image", label: "Service image", type: "image" as const },
    { name: "order", label: "Sort order", type: "number" as const },
    { name: "isActive", label: "Active", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Services"
        description="Manage public service offerings and images."
      />

      <AdminCreateFormCard title="Add service" endpoint="/api/admin/services" fields={fields} />

      <AdminPanel title="All services">
        <div className="overflow-x-auto rounded-xl border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{service.title}</td>
                  <td className="px-4 py-3">{service.order}</td>
                  <td className="px-4 py-3">
                    <TogglePublishButton
                      endpoint="/api/admin/services"
                      id={service.id}
                      published={service.isActive}
                      publishField="isActive"
                      activeLabel="Active"
                      inactiveLabel="Inactive"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <AdminEditButton
                        endpoint="/api/admin/services"
                        id={service.id}
                        title={service.title}
                        fields={fields}
                        initialValues={{
                          title: service.title,
                          shortDesc: service.shortDesc,
                          content: service.content,
                          icon: service.icon,
                          image: service.image,
                          order: service.order,
                          isActive: service.isActive,
                        }}
                      />
                      <DeleteButton endpoint="/api/admin/services" id={service.id} />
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

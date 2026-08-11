import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminVisaTypesPage() {
  await requireAdminSession();
  const visaTypes = await prisma.visaType.findMany({
    orderBy: { order: "asc" },
    take: 100,
  });

  const fields = [
    { name: "name", label: "Name", required: true },
    { name: "summary", label: "Short summary" },
    { name: "description", label: "Description", type: "richtext" as const, required: true },
    { name: "processingTime", label: "Processing time" },
    { name: "icon", label: "Icon key / emoji" },
    { name: "image", label: "Visa image", type: "image" as const },
    { name: "order", label: "Sort order", type: "number" as const },
    { name: "isActive", label: "Active", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Visa Types"
        description="Edit visa products shown across the site."
      />

      <AdminCreateFormCard title="Add visa type" endpoint="/api/admin/visa-types" fields={fields} />

      <AdminPanel title="All visa types">
        <div className="overflow-x-auto rounded-xl border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visaTypes.map((visa) => (
                <tr key={visa.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{visa.name}</td>
                  <td className="px-4 py-3">{visa.order}</td>
                  <td className="px-4 py-3">
                    <TogglePublishButton
                      endpoint="/api/admin/visa-types"
                      id={visa.id}
                      published={visa.isActive}
                      publishField="isActive"
                      activeLabel="Active"
                      inactiveLabel="Inactive"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <AdminEditButton
                        endpoint="/api/admin/visa-types"
                        id={visa.id}
                        title={visa.name}
                        fields={fields}
                        initialValues={{
                          name: visa.name,
                          summary: visa.summary,
                          description: visa.description,
                          processingTime: visa.processingTime,
                          icon: visa.icon,
                          image: visa.image,
                          order: visa.order,
                          isActive: visa.isActive,
                        }}
                      />
                      <DeleteButton endpoint="/api/admin/visa-types" id={visa.id} />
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

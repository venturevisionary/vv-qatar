import { DeleteButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminEmbassiesPage() {
  await requireAdminSession();
  const [embassies, countries] = await Promise.all([
    prisma.embassy.findMany({
      orderBy: { updatedAt: "desc" },
      include: { country: true },
      take: 100,
    }),
    prisma.country.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  const countriesWithoutEmbassy = countries.filter(
    (c) => !embassies.some((e) => e.countryId === c.id)
  );

  const createFields = [
    { name: "name", label: "Name", required: true },
    {
      name: "countryId",
      label: "Country",
      type: "select" as const,
      required: true,
      options: countriesWithoutEmbassy.map((c) => ({ value: c.id, label: c.name })),
    },
    { name: "address", label: "Address", type: "textarea" as const, required: true },
    { name: "phone", label: "Phone" },
    { name: "email", label: "Email", type: "email" as const },
    { name: "website", label: "Website", type: "url" as const },
    { name: "mapUrl", label: "Map URL", type: "url" as const },
    { name: "workingHours", label: "Working hours" },
  ];

  const editFields = createFields.filter((f) => f.name !== "countryId");

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Embassies"
        description="One embassy per country. Edit contact details anytime."
      />

      <AdminCreateFormCard
        title="Add embassy"
        endpoint="/api/admin/embassies"
        fields={createFields}
      />

      <AdminPanel title="All embassies">
        <div className="overflow-x-auto rounded-xl border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {embassies.map((embassy) => (
                <tr key={embassy.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{embassy.name}</td>
                  <td className="px-4 py-3">{embassy.country.name}</td>
                  <td className="px-4 py-3">{embassy.phone || "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <AdminEditButton
                        endpoint="/api/admin/embassies"
                        id={embassy.id}
                        title={embassy.name}
                        fields={editFields}
                        initialValues={{
                          name: embassy.name,
                          address: embassy.address,
                          phone: embassy.phone,
                          email: embassy.email,
                          website: embassy.website,
                          mapUrl: embassy.mapUrl,
                          workingHours: embassy.workingHours,
                        }}
                      />
                      <DeleteButton endpoint="/api/admin/embassies" id={embassy.id} />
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

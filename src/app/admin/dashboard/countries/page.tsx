import { DeleteButton, TogglePublishButton } from "@/components/admin/admin-actions";
import { AdminCreateFormCard } from "@/components/admin/admin-create-form-card";
import { AdminEditButton } from "@/components/admin/admin-resource-form";
import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { pruneNonSovereignCountries } from "@/lib/content";
import { SOVEREIGN_COUNTRY_SLUGS } from "@/lib/countries";
import { prisma } from "@/lib/prisma";

export default async function AdminCountriesPage() {
  await requireAdminSession();
  await pruneNonSovereignCountries();

  const countries = (
    await prisma.country.findMany({
      orderBy: [{ order: "asc" }, { name: "asc" }],
    })
  ).filter((country) => SOVEREIGN_COUNTRY_SLUGS.has(country.slug));

  const fields = [
    { name: "name", label: "Name", required: true },
    { name: "capital", label: "Capital" },
    { name: "region", label: "Region" },
    { name: "overview", label: "Overview", type: "richtext" as const, required: true },
    {
      name: "visaRequirements",
      label: "Visa requirements",
      type: "richtext" as const,
      required: true,
    },
    { name: "processingTime", label: "Processing time" },
    { name: "flagImage", label: "Flag image", type: "image" as const },
    { name: "heroImage", label: "Hero image", type: "image" as const },
    { name: "order", label: "Sort order", type: "number" as const },
    { name: "isPopular", label: "Popular", type: "checkbox" as const },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Countries"
        description={`Sovereign / UN member states only (${countries.length} countries). Territories are excluded.`}
      />

      <AdminCreateFormCard title="Add country" endpoint="/api/admin/countries" fields={fields} />

      <AdminPanel title="All countries">
        <div className="overflow-x-auto rounded-xl border border-[#073646]/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7fbfc] text-[11px] uppercase tracking-[0.14em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Region</th>
                <th className="px-4 py-3">Popular</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {countries.map((country) => (
                <tr key={country.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{country.name}</td>
                  <td className="px-4 py-3">{country.region || "—"}</td>
                  <td className="px-4 py-3">
                    <TogglePublishButton
                      endpoint="/api/admin/countries"
                      id={country.id}
                      published={country.isPopular}
                      publishField="isPopular"
                      activeLabel="Popular"
                      inactiveLabel="Normal"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <AdminEditButton
                        endpoint="/api/admin/countries"
                        id={country.id}
                        title={country.name}
                        fields={fields}
                        initialValues={{
                          name: country.name,
                          capital: country.capital,
                          region: country.region,
                          overview: country.overview,
                          visaRequirements: country.visaRequirements,
                          processingTime: country.processingTime,
                          flagImage: country.flagImage,
                          heroImage: country.heroImage,
                          order: country.order,
                          isPopular: country.isPopular,
                        }}
                      />
                      <DeleteButton endpoint="/api/admin/countries" id={country.id} />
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

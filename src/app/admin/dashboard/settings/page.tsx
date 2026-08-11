import { AdminSettingsClient } from "@/components/admin/admin-settings-client";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminSettingsPage() {
  const session = await requireAdminSession();
  const [settings, offices] = await Promise.all([
    prisma.siteSetting.findMany({ orderBy: { key: "asc" } }),
    prisma.officeLocation.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <AdminSettingsClient
      isSuperAdmin={session.user.role === "SUPER_ADMIN"}
      settings={settings.map((s) => ({
        id: s.id,
        key: s.key,
        value: s.value,
      }))}
      offices={offices.map((o) => ({
        id: o.id,
        city: o.city,
        country: o.country,
        address: o.address,
        phone: o.phone,
        email: o.email,
      }))}
    />
  );
}

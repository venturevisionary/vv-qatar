import { AdminSiteSeoClient } from "@/components/admin/admin-site-seo-client";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";
import { parseSiteSeo, SITE_SEO_SETTING_KEY } from "@/lib/site-seo";

export default async function AdminSiteSeoPage() {
  const session = await requireAdminSession();
  const setting = await prisma.siteSetting.findUnique({
    where: { key: SITE_SEO_SETTING_KEY },
  });

  return (
    <AdminSiteSeoClient
      initialSeo={parseSiteSeo(setting?.value)}
      canEdit={session.user.role === "SUPER_ADMIN"}
    />
  );
}

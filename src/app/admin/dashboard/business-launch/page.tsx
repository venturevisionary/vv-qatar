import { AdminDigitalMarketingClient } from "@/components/admin/admin-digital-marketing-client";
import { loadDigitalMarketingAdmin } from "@/lib/digital-marketing";
import { requireAdminSession } from "@/lib/admin-session";

export default async function AdminBusinessLaunchPage() {
  await requireAdminSession();
  const { content, databaseUnavailable } = await loadDigitalMarketingAdmin();

  return (
    <AdminDigitalMarketingClient
      initial={content}
      databaseUnavailable={databaseUnavailable}
    />
  );
}

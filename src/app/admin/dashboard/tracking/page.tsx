import { AdminTrackingClient } from "@/components/admin/admin-tracking-client";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";
import { parseTrackingConfig, TRACKING_SETTING_KEY } from "@/lib/tracking-config";

export default async function AdminTrackingPage() {
  const session = await requireAdminSession();
  const setting = await prisma.siteSetting.findUnique({ where: { key: TRACKING_SETTING_KEY } });

  return (
    <AdminTrackingClient
      initialConfig={parseTrackingConfig(setting?.value)}
      canEdit={session.user.role === "SUPER_ADMIN"}
    />
  );
}

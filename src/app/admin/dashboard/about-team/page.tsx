import { AdminAboutTeamClient } from "@/components/admin/admin-about-team-client";
import { parseAboutPage } from "@/lib/about-team";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminAboutTeamPage() {
  await requireAdminSession();

  const setting = await prisma.siteSetting.findUnique({
    where: { key: "aboutPage" },
  });
  const about = parseAboutPage(setting?.value);

  return (
    <AdminAboutTeamClient
      initialFounder={about.founder}
      initialTeam={about.team}
    />
  );
}

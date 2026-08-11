import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth";

export async function getAdminSession() {
  return getServerSession(authOptions);
}

export async function requireAdminSession() {
  const session = await getAdminSession();

  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  return session;
}

export async function requireSuperAdmin() {
  const session = await requireAdminSession();

  if (session.user.role !== "SUPER_ADMIN") {
    redirect("/admin/dashboard");
  }

  return session;
}

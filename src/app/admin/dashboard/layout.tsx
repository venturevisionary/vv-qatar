import { AdminProviders } from "@/components/admin/admin-providers";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdminSession } from "@/lib/admin-session";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();

  return (
    <AdminProviders>
      <AdminShell
        userName={session.user.name || "Admin"}
        userRole={session.user.role}
      >
        {children}
      </AdminShell>
    </AdminProviders>
  );
}

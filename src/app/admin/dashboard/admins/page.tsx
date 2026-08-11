import Link from "next/link";

import { DeleteButton } from "@/components/admin/admin-actions";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminAdminsPage() {
  const session = await requireAdminSession();
  const isSuper = session.user.role === "SUPER_ADMIN";

  const admins = isSuper
    ? await prisma.adminUser.findMany({
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
        },
      })
    : [];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Admins"
        description="Manage dashboard operator accounts."
        actions={
          <Link
            href="/admin/create"
            className="rounded-full bg-[#d4af37] px-5 py-2.5 text-sm font-semibold text-[#073646] shadow-[0_12px_30px_rgba(212,175,55,0.28)] hover:bg-[#e0c05a]"
          >
            Create admin
          </Link>
        }
      />

      {!isSuper ? (
        <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          Only SUPER_ADMIN can view and manage admin accounts. You can still create a
          new admin with the master key at{" "}
          <Link href="/admin/create" className="font-semibold underline">
            /admin/create
          </Link>
          .
        </div>
      ) : (
        <div className="overflow-hidden rounded-[1.5rem] border border-[#073646]/10 bg-white/90 shadow-[0_18px_50px_rgba(7,54,70,0.06)]">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[linear-gradient(180deg,#edf4f6,#e4eef1)] text-[11px] uppercase tracking-[0.16em] text-[#087d8c]">
              <tr>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-4 py-3.5">Created</th>
                <th className="px-4 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{admin.name}</td>
                  <td className="px-4 py-3">{admin.email}</td>
                  <td className="px-4 py-3 text-xs uppercase tracking-wide">
                    {admin.role.replace("_", " ")}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {admin.createdAt.toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    {admin.id === session.user.id ? (
                      <span className="text-xs text-slate-400">You</span>
                    ) : (
                      <DeleteButton endpoint="/api/admin/admins" id={admin.id} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

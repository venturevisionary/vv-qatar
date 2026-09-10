import { DeleteButton, LeadStatusSelect } from "@/components/admin/admin-actions";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader } from "@/components/admin/admin-ui";

export default async function AdminLeadsPage() {
  await requireAdminSession();

  const [contacts, eligibility, callbacks, newsletter] = await Promise.all([
    prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" }, take: 80 }),
    prisma.eligibilitySubmission.findMany({
      orderBy: { createdAt: "desc" },
      take: 80,
    }),
    prisma.callbackRequest.findMany({ orderBy: { createdAt: "desc" }, take: 80 }),
    prisma.newsletterSubscriber.findMany({
      orderBy: { subscribedAt: "desc" },
      take: 200,
    }),
  ]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Leads"
        description="Contact inquiries, eligibility checks, callbacks, and newsletter subscribers."
      />

      <section className="space-y-3">
        <h2 className="font-heading text-xl">Newsletter subscribers</h2>
        <p className="text-sm text-slate-600">
          Emails submitted from the footer and blog newsletter forms are saved here.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[#073646]/10 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#edf4f6] text-xs uppercase tracking-[0.14em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Subscribed</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {newsletter.map((item) => (
                <tr key={item.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{item.email}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {new Date(item.subscribedAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <DeleteButton
                      endpoint="/api/admin/leads?kind=newsletter"
                      id={item.id}
                    />
                  </td>
                </tr>
              ))}
              {newsletter.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={3}>
                    No newsletter subscribers yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl">Contact inquiries</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#073646]/10 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#edf4f6] text-xs uppercase tracking-[0.14em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((item) => (
                <tr key={item.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{item.name}</td>
                  <td className="px-4 py-3">
                    <div>{item.email}</div>
                    <div className="text-xs text-slate-500">{item.phone}</div>
                  </td>
                  <td className="px-4 py-3 max-w-xs truncate">{item.subject}</td>
                  <td className="px-4 py-3">
                    <LeadStatusSelect id={item.id} status={item.status} kind="contact" />
                  </td>
                  <td className="px-4 py-3">
                    <DeleteButton
                      endpoint={`/api/admin/leads?kind=contact`}
                      id={item.id}
                    />
                  </td>
                </tr>
              ))}
              {contacts.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={5}>
                    No contact leads yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl">Eligibility submissions</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#073646]/10 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#edf4f6] text-xs uppercase tracking-[0.14em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Destination</th>
                <th className="px-4 py-3">Purpose</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {eligibility.map((item) => (
                <tr key={item.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-xs text-slate-500">{item.contact}</div>
                  </td>
                  <td className="px-4 py-3">{item.destinationCountry}</td>
                  <td className="px-4 py-3">{item.purpose}</td>
                  <td className="px-4 py-3">
                    <LeadStatusSelect
                      id={item.id}
                      status={item.status}
                      kind="eligibility"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <DeleteButton
                      endpoint={`/api/admin/leads?kind=eligibility`}
                      id={item.id}
                    />
                  </td>
                </tr>
              ))}
              {eligibility.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={5}>
                    No eligibility submissions yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl">Callback requests</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#073646]/10 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#edf4f6] text-xs uppercase tracking-[0.14em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Preferred</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {callbacks.map((item) => (
                <tr key={item.id} className="border-t border-[#073646]/8">
                  <td className="px-4 py-3 font-medium">{item.name}</td>
                  <td className="px-4 py-3">{item.phone}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {item.preferredDate
                      ? new Date(item.preferredDate).toLocaleDateString()
                      : "—"}{" "}
                    {item.preferredTime || ""}
                  </td>
                  <td className="px-4 py-3">
                    <LeadStatusSelect id={item.id} status={item.status} kind="callback" />
                  </td>
                  <td className="px-4 py-3">
                    <DeleteButton
                      endpoint={`/api/admin/leads?kind=callback`}
                      id={item.id}
                    />
                  </td>
                </tr>
              ))}
              {callbacks.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={5}>
                    No callback requests yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

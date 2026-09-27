import { LeadsInbox } from "@/components/admin/leads-inbox";
import {
  fromCallback,
  fromContactInquiry,
  fromEligibility,
  fromNewsletter,
} from "@/lib/admin-leads";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export default async function AdminLeadsPage() {
  await requireAdminSession();

  const [contacts, eligibility, callbacks, newsletter] = await Promise.all([
    prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" }, take: 300 }),
    prisma.eligibilitySubmission.findMany({ orderBy: { createdAt: "desc" }, take: 300 }),
    prisma.callbackRequest.findMany({ orderBy: { createdAt: "desc" }, take: 300 }),
    prisma.newsletterSubscriber.findMany({ orderBy: { subscribedAt: "desc" }, take: 500 }),
  ]);

  const leads = [
    ...contacts.map(fromContactInquiry),
    ...eligibility.map(fromEligibility),
    ...callbacks.map(fromCallback),
    ...newsletter.map(fromNewsletter),
  ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return <LeadsInbox leads={leads} generatedAt={new Date().toISOString()} />;
}

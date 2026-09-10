import Link from "next/link";
import {
  BookOpen,
  Globe2,
  MessageSquare,
  Newspaper,
  Sparkles,
  Users,
} from "lucide-react";
import { Prisma } from "@prisma/client";

import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

type DashboardCounts = {
  contactCount: number;
  eligibilityCount: number;
  callbackCount: number;
  newsletterCount: number;
  blogCount: number;
  successCount: number;
  testimonialCount: number;
  serviceCount: number;
  countryCount: number;
  newLeads: number;
};

async function getDashboardCounts(): Promise<DashboardCounts> {
  const empty: DashboardCounts = {
    contactCount: 0,
    eligibilityCount: 0,
    callbackCount: 0,
    newsletterCount: 0,
    blogCount: 0,
    successCount: 0,
    testimonialCount: 0,
    serviceCount: 0,
    countryCount: 0,
    newLeads: 0,
  };

  try {
    // One round-trip / one pooled client — avoids exhausting Supabase session slots
    const rows = await prisma.$queryRaw<DashboardCounts[]>(Prisma.sql`
      SELECT
        (SELECT COUNT(*)::int FROM "ContactInquiry") AS "contactCount",
        (SELECT COUNT(*)::int FROM "EligibilitySubmission") AS "eligibilityCount",
        (SELECT COUNT(*)::int FROM "CallbackRequest") AS "callbackCount",
        (SELECT COUNT(*)::int FROM "NewsletterSubscriber") AS "newsletterCount",
        (SELECT COUNT(*)::int FROM "BlogPost") AS "blogCount",
        (SELECT COUNT(*)::int FROM "SuccessStory") AS "successCount",
        (SELECT COUNT(*)::int FROM "Testimonial") AS "testimonialCount",
        (SELECT COUNT(*)::int FROM "Service") AS "serviceCount",
        (SELECT COUNT(*)::int FROM "Country") AS "countryCount",
        (SELECT COUNT(*)::int FROM "ContactInquiry" WHERE status = 'NEW') AS "newLeads"
    `);

    const row = rows[0];
    if (!row) return empty;

    return {
      contactCount: Number(row.contactCount) || 0,
      eligibilityCount: Number(row.eligibilityCount) || 0,
      callbackCount: Number(row.callbackCount) || 0,
      newsletterCount: Number(row.newsletterCount) || 0,
      blogCount: Number(row.blogCount) || 0,
      successCount: Number(row.successCount) || 0,
      testimonialCount: Number(row.testimonialCount) || 0,
      serviceCount: Number(row.serviceCount) || 0,
      countryCount: Number(row.countryCount) || 0,
      newLeads: Number(row.newLeads) || 0,
    };
  } catch (error) {
    console.error("[admin/dashboard] count query failed", error);
    return empty;
  }
}

export default async function AdminDashboardPage() {
  await requireAdminSession();

  const {
    contactCount,
    eligibilityCount,
    callbackCount,
    newsletterCount,
    blogCount,
    successCount,
    testimonialCount,
    serviceCount,
    countryCount,
    newLeads,
  } = await getDashboardCounts();

  const stats = [
    { label: "New contact leads", value: newLeads, href: "/admin/dashboard/leads" },
    { label: "Contact inquiries", value: contactCount, href: "/admin/dashboard/leads" },
    { label: "Eligibility checks", value: eligibilityCount, href: "/admin/dashboard/leads" },
    { label: "Callbacks", value: callbackCount, href: "/admin/dashboard/leads" },
    { label: "Newsletter emails", value: newsletterCount, href: "/admin/dashboard/leads" },
    { label: "Blog posts", value: blogCount, href: "/admin/dashboard/blog" },
    { label: "Success stories", value: successCount, href: "/admin/dashboard/success-stories" },
    { label: "Testimonials", value: testimonialCount, href: "/admin/dashboard/testimonials" },
    { label: "Services", value: serviceCount, href: "/admin/dashboard/services" },
    { label: "Countries", value: countryCount, href: "/admin/dashboard/countries" },
  ];

  const shortcuts = [
    { href: "/admin/dashboard/leads", label: "Review leads", icon: Users },
    { href: "/admin/dashboard/blog", label: "Manage blog", icon: Newspaper },
    { href: "/admin/dashboard/success-stories", label: "Success stories", icon: Sparkles },
    { href: "/admin/dashboard/services", label: "Services", icon: BookOpen },
    { href: "/admin/dashboard/countries", label: "Countries", icon: Globe2 },
    { href: "/admin/dashboard/testimonials", label: "Testimonials", icon: MessageSquare },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Operations overview"
        description="Create, edit, and publish live site content from one place."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-2xl border border-[#073646]/10 bg-white p-5 shadow-[0_10px_28px_rgba(7,54,70,0.04)] transition hover:-translate-y-0.5 hover:border-[#087d8c]/40"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
              {stat.label}
            </p>
            <p className="font-heading mt-3 text-3xl text-[#073646]">{stat.value}</p>
          </Link>
        ))}
      </div>

      <AdminPanel title="Quick actions">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-3 rounded-xl border border-[#073646]/10 bg-[#f7fbfc] px-4 py-3.5 text-sm font-semibold text-[#073646] transition hover:border-[#d4af37]/50 hover:bg-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#073646] text-[#f5dfa1]">
                  <Icon className="h-4 w-4" />
                </span>
                {item.label}
              </Link>
            );
          })}
        </div>
      </AdminPanel>
    </div>
  );
}

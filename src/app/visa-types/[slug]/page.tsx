import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  MessageCircle,
} from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";
import { Reveal } from "@/components/shared/reveal";
import {
  getGlobalContent,
  getVisaType,
  getVisaTypes,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type VisaTypeDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function VisaTypeDetailPage({
  params,
}: VisaTypeDetailPageProps) {
  const { slug } = await params;
  const [category, globalContent] = await Promise.all([
    getVisaType(slug),
    getGlobalContent(),
  ]);

  if (!category) {
    notFound();
  }

  const { siteConfig } = globalContent;
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like consultation for a ${category.title}.`
  )}`;

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Visa Pathway"
        title={`${category.title} guidance from Qatar`}
        description={category.description}
        heroImage={category.image}
        heroImageAlt={`${category.title} consultation and application support`}
        path={`/visa-types/${category.slug}`}
      >
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-8">
            <Reveal className="teal-card rounded-[2rem] p-8 sm:p-10">
              <div className="flex items-center gap-3 text-[#087d8c]">
                <Compass className="h-5 w-5" />
                <p className="text-sm font-semibold uppercase tracking-[0.24em]">
                  Pathway Overview
                </p>
              </div>
              <h2 className="mt-5 text-4xl font-semibold text-[#073646]">
                What this service includes
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                {category.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {category.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-start gap-3 rounded-2xl border border-[#073646]/8 bg-white/75 p-5"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#d4af37]" />
                    <p className="font-semibold leading-6 text-[#073646]">{highlight}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="teal-card rounded-[2rem] p-8 sm:p-10">
              <div className="flex items-center gap-3 text-[#087d8c]">
                <FileText className="h-5 w-5" />
                <p className="text-sm font-semibold uppercase tracking-[0.24em]">
                  Document Checklist
                </p>
              </div>
              <h2 className="mt-5 text-4xl font-semibold text-[#073646]">
                Common documents to prepare
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Exact requirements depend on your destination and personal profile. Our
                team will provide a tailored checklist after consultation.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {category.documents.map((document) => (
                  <div
                    key={document}
                    className="flex items-center gap-3 rounded-2xl bg-[#073646] px-5 py-4 text-white"
                  >
                    <ClipboardCheck className="h-5 w-5 shrink-0 text-[#f5dfa1]" />
                    <span className="text-sm leading-6">{document}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="teal-card rounded-[2rem] p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
                Application Journey
              </p>
              <h2 className="mt-5 text-4xl font-semibold text-[#073646]">
                Your process, step by step
              </h2>
              <div className="mt-8 space-y-4">
                {category.process.map((step, index) => (
                  <div
                    key={step}
                    className="grid gap-4 rounded-3xl border border-[#073646]/10 bg-white p-5 sm:grid-cols-[64px_1fr] sm:items-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073646] text-lg font-semibold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-[#073646]">{step}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        Guided by a Venture Visionary consultant from Qatar.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal
              eager
              delay={0.12}
              className="overflow-hidden rounded-[2rem] bg-[#073646] p-8 text-white shadow-[0_24px_70px_rgba(7,54,70,0.22)]"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]">
                Expert Consultation
              </p>
              <h2 className="mt-4 text-4xl font-semibold">Ready to start your file?</h2>
              <p className="mt-4 leading-7 text-slate-200">
                Get a profile-based checklist, clear timeline, and direct guidance for
                your {category.title.toLowerCase()} application.
              </p>
              <div className="mt-8 space-y-3">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 font-semibold text-[#073646]"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp an Expert
                </a>
                <Link
                  href="/eligibility"
                  className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:border-[#d4af37] hover:text-[#f5dfa1]"
                >
                  Check Eligibility
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
              <div className="mt-8 border-t border-white/10 pt-6 text-sm leading-7 text-slate-300">
                <p>{siteConfig.phoneNumber}</p>
                <p>{siteConfig.contactEmail}</p>
                <p>{siteConfig.location}</p>
              </div>
            </Reveal>
          </aside>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}

export async function generateStaticParams() {
  const categories = await getVisaTypes();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: VisaTypeDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getVisaType(slug);

  if (!category) {
    return { title: "Visa category not found" };
  }

  return pageMetadata({
    title: `${category.title} from Qatar`,
    description: category.description,
    path: `/visa-types/${category.slug}`,
    image: category.image,
  });
}

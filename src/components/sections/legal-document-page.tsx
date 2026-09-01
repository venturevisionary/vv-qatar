"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Mail,
  Phone,
  Scale,
  ShieldCheck,
} from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import type { LegalBlock, LegalDocument } from "@/data/legal/types";
import { legalDocumentsNav } from "@/data/legal/shared";

type LegalDocumentPageProps = {
  document: LegalDocument;
};

function renderBlock(block: LegalBlock, index: number) {
  if (block.type === "subheading") {
    return (
      <h3
        key={index}
        className="mt-6 text-lg font-semibold text-[#073646] first:mt-0"
      >
        {block.text}
      </h3>
    );
  }

  if (block.type === "list") {
    return (
      <ul
        key={index}
        className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600 sm:text-base"
      >
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <p
      key={index}
      className="mt-4 text-sm leading-7 text-slate-600 first:mt-0 sm:text-base sm:leading-8"
    >
      {block.text}
    </p>
  );
}

export function LegalDocumentPage({ document }: LegalDocumentPageProps) {
  const [activeSection, setActiveSection] = useState(document.sections[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    document.sections.forEach((section) => {
      const element = window.document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [document.sections]);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <Reveal className="teal-card rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#073646] text-[#f5dfa1]">
              <Scale className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                On this page
              </p>
              <p className="mt-1 text-sm font-semibold text-[#073646]">
                {document.shortTitle}
              </p>
            </div>
          </div>

          <nav className="mt-5 max-h-[50vh] space-y-1 overflow-y-auto pr-1 lg:max-h-[calc(100vh-12rem)]">
            {document.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                  activeSection === section.id
                    ? "bg-[#073646] font-semibold text-white"
                    : "text-slate-600 hover:bg-[#073646]/5 hover:text-[#073646]"
                }`}
              >
                {section.title}
              </a>
            ))}
          </nav>

          <div className="mt-6 border-t border-[#073646]/10 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
              Related policies
            </p>
            <div className="mt-3 space-y-2">
              {legalDocumentsNav
                .filter((item) => item.path !== document.path)
                .map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-slate-600 transition hover:bg-[#087d8c]/8 hover:text-[#073646]"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#087d8c]" />
                  </Link>
                ))}
            </div>
          </div>
        </Reveal>
      </aside>

      <div className="min-w-0 space-y-8">
        <Reveal className="teal-card overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]">
          <div className="border-b border-[#073646]/8 bg-gradient-to-r from-[#073646] to-[#087d8c] px-5 py-6 text-white sm:px-8 sm:py-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <FileText className="h-3.5 w-3.5" />
                Legal document
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                Last updated {document.lastUpdated}
              </span>
            </div>
            <h2 className="mt-5 text-2xl font-semibold sm:text-4xl">{document.title}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-100 sm:text-base">
              Operated by Venture Visionary Trading, Contracting & Services W.L.L., Doha, Qatar.
            </p>
          </div>

          <div className="space-y-4 px-5 py-6 sm:px-8 sm:py-8">
            {document.intro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-sm leading-7 text-slate-600 sm:text-base sm:leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        {document.sections.map((section, sectionIndex) => (
          <Reveal
            key={section.id}
            delay={Math.min(sectionIndex * 0.03, 0.18)}
            className="teal-card scroll-mt-28 rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#d4af37]/15 text-sm font-semibold text-[#073646]">
                {String(sectionIndex + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <h2
                  id={section.id}
                  className="text-xl font-semibold text-[#073646] sm:text-2xl"
                >
                  {section.title}
                </h2>
                <div className="mt-2 h-px w-16 bg-[#d4af37]" />
                <div className="mt-4">{section.blocks.map(renderBlock)}</div>
              </div>
            </div>
          </Reveal>
        ))}

        {document.closingNote ? (
          <Reveal className="rounded-[1.5rem] border border-[#d4af37]/30 bg-[#d4af37]/10 p-5 sm:rounded-[2rem] sm:p-6">
            <div className="flex gap-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#087d8c]" />
              <p className="text-sm leading-7 text-[#073646] sm:text-base">
                {document.closingNote}
              </p>
            </div>
          </Reveal>
        ) : null}

        <Reveal className="overflow-hidden rounded-[1.5rem] bg-[#073646] p-5 text-white sm:rounded-[2rem] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]">
            Need help?
          </p>
          <h3 className="mt-3 text-2xl font-semibold">Contact our team</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
            Questions about this policy? Reach out and we will respond in accordance with
            applicable legal requirements.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:info@vvqatar.com"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#073646] transition hover:bg-[#d4af37]"
            >
              <Mail className="h-4 w-4" />
              info@vvqatar.com
            </a>
            <a
              href="tel:+97433101998"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
            >
              <Phone className="h-4 w-4" />
              +974 3310 1998
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
            >
              Contact page
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

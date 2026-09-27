"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Lightbulb,
  Plane,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { SafeImage } from "@/components/shared/safe-image";
import type { BlogArticle } from "@/data/blog";
import {
  articlesForPillar,
  BLOG_PILLARS,
  blogHrefForCategory,
  hasBlogCoverImage,
  type BlogPillarId,
} from "@/lib/blog-categories";
import { formatBlogPublishedDate } from "@/lib/blog-format";
import { easeSoft } from "@/lib/motion";

const pillarIcons: Record<BlogPillarId, LucideIcon> = {
  visa: Plane,
  business: BriefcaseBusiness,
};

type MobileNewsSheetProps = {
  open: boolean;
  onClose: () => void;
  articles?: BlogArticle[];
};

export function MobileNewsSheet({
  open,
  onClose,
  articles = [],
}: MobileNewsSheetProps) {
  const [activePillar, setActivePillar] = useState<BlogPillarId>("visa");
  const shouldReduceMotion = useReducedMotion();

  const activeMeta = BLOG_PILLARS.find((item) => item.id === activePillar)!;
  const pillarArticles = useMemo(
    () => articlesForPillar(articles, activePillar, 5),
    [articles, activePillar]
  );
  const PillarIcon = pillarIcons[activePillar];

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close insights menu"
            className="fixed inset-0 z-[60] bg-[#021015]/72 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Insights blog topics"
            className="fixed inset-x-0 bottom-0 z-[70] flex max-h-[min(88vh,720px)] flex-col overflow-hidden rounded-t-[1.75rem] border border-[#d4af37]/35 bg-[linear-gradient(165deg,#03161d,#052833_55%,#041f29)] shadow-[0_-24px_80px_rgba(0,0,0,0.55)]"
            initial={
              shouldReduceMotion ? false : { y: "100%", opacity: 0.85 }
            }
            animate={{ y: 0, opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { y: "108%", opacity: 0.9 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          >
            <div className="flex items-start justify-between gap-3 px-4 pb-2 pt-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                  <Lightbulb className="h-3 w-3" />
                  Insights
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Pick a blog topic — Visa or Business stories.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto px-4 pb-3">
              {BLOG_PILLARS.map((pillar) => {
                const active = pillar.id === activePillar;
                const Icon = pillarIcons[pillar.id];
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pillar.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      active
                        ? "bg-[linear-gradient(135deg,#f5dfa1,#d4af37)] text-[#073646]"
                        : "border border-white/12 bg-white/[0.06] text-slate-200"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {pillar.chipLabel}
                  </button>
                );
              })}
            </div>

            <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <PillarIcon className="h-4 w-4 shrink-0 text-[#d4af37]" />
                  <p className="truncate font-heading text-lg text-white">
                    {activeMeta.label}
                  </p>
                </div>
                <Link
                  href={blogHrefForCategory(activePillar)}
                  onClick={onClose}
                  className="shrink-0 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 py-1.5 text-[11px] font-semibold text-[#f5dfa1]"
                >
                  All
                </Link>
              </div>

              {pillarArticles.map((article, index) => (
                <motion.div
                  key={article.slug}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: shouldReduceMotion ? 0 : 0.04 + index * 0.03,
                    duration: 0.28,
                    ease: easeSoft,
                  }}
                >
                  <Link
                    href={`/blog/${article.slug}`}
                    onClick={onClose}
                    className="flex gap-3 rounded-[1.15rem] border border-white/10 bg-white/[0.05] p-2.5"
                  >
                    {hasBlogCoverImage(article.image) ? (
                      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl">
                        <SafeImage
                          src={article.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-14 w-12 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(145deg,#073646,#087d8c)] text-[#f5dfa1]">
                        <BookOpen className="h-4 w-4" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-semibold text-white">
                        {article.title}
                      </p>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        {article.region} · {formatBlogPublishedDate(article.publishedAt)}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#d4af37]" />
                  </Link>
                </motion.div>
              ))}

              <Link
                href={blogHrefForCategory(activePillar)}
                onClick={onClose}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/12 px-4 py-3 text-sm font-semibold text-[#f5dfa1]"
              >
                View all {activeMeta.chipLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/blog"
                onClick={onClose}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#f5dfa1,#d4af37)] px-4 py-3 text-sm font-semibold text-[#073646]"
              >
                <BookOpen className="h-4 w-4" />
                Browse all insights
              </Link>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

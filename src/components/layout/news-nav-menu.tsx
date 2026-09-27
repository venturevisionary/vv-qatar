"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronDown,
  Newspaper,
  Plane,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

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
import { useIsClient } from "@/lib/use-is-client";

const pillarIcons: Record<BlogPillarId, LucideIcon> = {
  visa: Plane,
  business: BriefcaseBusiness,
};

type NewsNavMenuProps = {
  articles?: BlogArticle[];
};

export function NewsNavMenu({ articles = [] }: NewsNavMenuProps) {
  const [open, setOpen] = useState(false);
  const mounted = useIsClient();
  const [activePillar, setActivePillar] = useState<BlogPillarId>("visa");
  const [featuredSlug, setFeaturedSlug] = useState<string | null>(null);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeMeta = BLOG_PILLARS.find((item) => item.id === activePillar)!;
  const pillarArticles = useMemo(
    () => articlesForPillar(articles, activePillar, 5),
    [articles, activePillar]
  );
  const featured =
    pillarArticles.find((item) => item.slug === featuredSlug) ??
    pillarArticles[0] ??
    null;
  const PillarIcon = pillarIcons[activePillar];

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  function selectPillar(id: BlogPillarId) {
    setActivePillar(id);
    setFeaturedSlug(null);
  }

  function updatePanelPosition() {
    const trigger = rootRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const panelWidth = Math.min(920, window.innerWidth - 24);
    const left = Math.min(
      Math.max(12, rect.left + rect.width / 2 - panelWidth / 2),
      window.innerWidth - panelWidth - 12
    );

    setPanelStyle({
      position: "fixed",
      top: rect.bottom,
      left,
      width: panelWidth,
      zIndex: 200,
      paddingTop: 10,
    });
  }

  function openMenu() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    updatePanelPosition();
    setOpen(true);
  }

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 220);
  }

  useEffect(() => {
    if (!open) return;

    function onViewportChange() {
      updatePanelPosition();
    }

    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    return () => {
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
    };
  }, [open]);

  const panel = (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="insights-mega-menu"
          style={panelStyle}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: easeSoft }}
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
          className="pointer-events-auto"
        >
          <div className="overflow-hidden rounded-[1.85rem] border border-[#d4af37]/30 bg-[linear-gradient(160deg,#03161d_0%,#052833_48%,#041f29_100%)] shadow-[0_36px_100px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            <div className="h-px w-full bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)]" />

            <div className="grid lg:grid-cols-[220px_minmax(0,1fr)_260px]">
              <div className="border-b border-white/10 bg-black/20 p-3.5 lg:border-b-0 lg:border-r lg:border-white/10">
                <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]/90">
                  Blog topics
                </p>
                <div className="space-y-1">
                  {BLOG_PILLARS.map((pillar) => {
                    const active = pillar.id === activePillar;
                    const Icon = pillarIcons[pillar.id];
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onMouseEnter={() => selectPillar(pillar.id)}
                        onFocus={() => selectPillar(pillar.id)}
                        className={`group flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition duration-200 ${
                          active
                            ? "bg-[#d4af37] text-[#073646] shadow-[0_12px_28px_rgba(212,175,55,0.28)]"
                            : "text-slate-200 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-[#073646]/15 text-[#073646]"
                              : "bg-white/8 text-[#d4af37]"
                          }`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={2} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold leading-snug">
                            {pillar.label}
                          </span>
                          <span
                            className={`mt-0.5 block line-clamp-2 text-[11px] leading-4 ${
                              active ? "text-[#073646]/70" : "text-slate-400"
                            }`}
                          >
                            {pillar.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/blog"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-white transition hover:border-[#d4af37]/5 hover:text-[#f5dfa1]"
                >
                  All insights
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="flex max-h-[min(70vh,560px)] flex-col p-4 sm:p-5">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <PillarIcon className="h-4 w-4 text-[#d4af37]" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                        {activeMeta.label}
                      </p>
                    </div>
                    <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-300">
                      {activeMeta.description}
                    </p>
                  </div>
                  <Link
                    href={blogHrefForCategory(activePillar)}
                    className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#d4af37]/5 hover:text-[#f5dfa1]"
                  >
                    View all
                  </Link>
                </div>

                {pillarArticles.length ? (
                  <div className="space-y-2 overflow-y-auto pr-1">
                    <AnimatePresence mode="wait">
                      {pillarArticles.map((article, index) => {
                        const isFeatured = featured?.slug === article.slug;
                        return (
                          <motion.div
                            key={`${activePillar}-${article.slug}`}
                            initial={
                              shouldReduceMotion ? false : { opacity: 0, y: 8 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.03, duration: 0.2 }}
                          >
                            <Link
                              href={`/blog/${article.slug}`}
                              onMouseEnter={() => setFeaturedSlug(article.slug)}
                              onFocus={() => setFeaturedSlug(article.slug)}
                              className={`group flex gap-3 overflow-hidden rounded-2xl border p-2.5 transition duration-200 ${
                                isFeatured
                                  ? "border-[#d4af37]/55 bg-white/10"
                                  : "border-white/10 bg-white/[0.035] hover:border-[#d4af37]/35 hover:bg-white/[0.07]"
                              }`}
                            >
                              {hasBlogCoverImage(article.image) ? (
                                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl">
                                  <SafeImage
                                    src={article.image}
                                    alt=""
                                    fill
                                    sizes="96px"
                                    className="object-cover"
                                  />
                                </div>
                              ) : (
                                <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(145deg,#073646,#087d8c)] text-[#f5dfa1]">
                                  <Newspaper className="h-5 w-5" />
                                </div>
                              )}
                              <div className="min-w-0 flex-1 py-0.5">
                                <p className="line-clamp-2 text-sm font-semibold text-white transition group-hover:text-[#f5dfa1]">
                                  {article.title}
                                </p>
                                <p className="mt-1 truncate text-[11px] text-slate-400">
                                  {article.region} · {formatBlogPublishedDate(article.publishedAt)}
                                </p>
                              </div>
                            </Link>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>

                    <Link
                      href={blogHrefForCategory(activePillar)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/12 px-4 py-2.5 text-sm font-semibold text-[#f5dfa1] transition hover:bg-[#d4af37] hover:text-[#073646]"
                    >
                      All {activeMeta.chipLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-10 text-center">
                    <p className="max-w-sm text-sm leading-6 text-slate-300">
                      New {activeMeta.shortLabel.toLowerCase()} blog posts are
                      coming soon. Browse all insights meanwhile.
                    </p>
                  </div>
                )}
              </div>

              <div className="hidden border-t border-white/10 p-4 lg:block lg:border-l lg:border-t-0 lg:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]/90">
                  Featured story
                </p>
                {featured ? (
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="group mt-3 block overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/25"
                  >
                    {hasBlogCoverImage(featured.image) ? (
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <SafeImage
                          key={featured.slug}
                          src={featured.image}
                          alt={featured.title}
                          fill
                          sizes="260px"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#03161d] via-[#03161d]/45 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-4">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
                            {activeMeta.label}
                          </p>
                          <p className="mt-1 font-heading text-lg leading-snug text-white">
                            {featured.title}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1]">
                            Read briefing
                            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative flex aspect-[4/3] flex-col justify-end overflow-hidden bg-[linear-gradient(160deg,#03161d,#073646_55%,#087d8c)] p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
                          {activeMeta.label}
                        </p>
                        <p className="mt-2 font-heading text-lg leading-snug text-white">
                          {featured.title}
                        </p>
                        <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-300">
                          {featured.excerpt}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1]">
                          Read briefing
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    )}
                  </Link>
                ) : (
                  <div className="mt-3 flex aspect-[4/3] items-center justify-center rounded-[1.35rem] border border-dashed border-white/15 bg-black/20 px-4 text-center text-sm text-slate-400">
                    <Newspaper className="mr-2 h-4 w-4" />
                    No stories yet
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <Link
        href="/blog"
        prefetch={false}
        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-[#d4af37] ${
          open ? "bg-white/8 text-[#d4af37]" : ""
        }`}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={openMenu}
        onClick={(event) => {
          if (window.matchMedia("(hover: none)").matches) {
            event.preventDefault();
            if (open) scheduleClose();
            else openMenu();
          }
        }}
      >
        Insights
        <ChevronDown
          className={`h-4 w-4 transition duration-300 ${open ? "rotate-180" : ""}`}
        />
      </Link>

      {mounted ? createPortal(panel, document.body) : null}
    </div>
  );
}

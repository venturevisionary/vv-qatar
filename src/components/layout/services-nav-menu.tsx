"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  FileBadge2,
  Megaphone,
  Plane,
  Scale,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

import {
  businessServiceCategories,
  businessServices,
  getVisaServiceHighlights,
} from "@/data/business-services";
import { SafeImage } from "@/components/shared/safe-image";
import { useIsClient } from "@/lib/use-is-client";

type MenuCategoryId = "visa" | (typeof businessServiceCategories)[number]["id"];

const categoryIcons: Record<MenuCategoryId, LucideIcon> = {
  visa: Plane,
  "business-setup": Building2,
  "corporate-pro": FileBadge2,
  hr: Users,
  "intellectual-property": Scale,
  support: ShieldCheck,
  other: BriefcaseBusiness,
};

const menuCategories: {
  id: MenuCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: "visa",
    label: "Visa Consultancy",
    description: "Study, work, visit, and migration pathways from Qatar.",
  },
  ...businessServiceCategories.map((category) => ({
    id: category.id,
    label: category.label,
    description: category.description,
  })),
];

type MenuItem = {
  href: string;
  title: string;
  description: string;
  image: string;
};

export function ServicesNavMenu() {
  const [open, setOpen] = useState(false);
  const mounted = useIsClient();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("business-setup");
  const [featuredHref, setFeaturedHref] = useState<string | null>(null);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visaServices = useMemo(() => getVisaServiceHighlights(), []);

  const activeItems = useMemo<MenuItem[]>(() => {
    if (activeCategory === "visa") {
      return visaServices.map((service) => ({
        href: service.href,
        title: service.title,
        description: service.description,
        image: service.image,
      }));
    }

    return businessServices
      .filter((service) => service.category === activeCategory)
      .map((service) => ({
        href: `/services/${service.slug}`,
        title: service.title,
        description: service.shortDesc,
        image: service.image,
      }));
  }, [activeCategory, visaServices]);

  const activeMeta = menuCategories.find((item) => item.id === activeCategory);
  const featuredItem =
    activeItems.find((item) => item.href === featuredHref) ?? activeItems[0] ?? null;
  const CategoryIcon = categoryIcons[activeCategory] ?? BriefcaseBusiness;

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  function selectCategory(id: MenuCategoryId) {
    setActiveCategory(id);
    setFeaturedHref(null);
  }

  function updatePanelPosition() {
    const trigger = rootRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const panelWidth = Math.min(1120, window.innerWidth - 24);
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
          key="services-mega-menu"
          style={panelStyle}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
          className="pointer-events-auto"
        >
          <div className="overflow-hidden rounded-[1.85rem] border border-[#d4af37]/30 bg-[linear-gradient(160deg,#03161d_0%,#052833_48%,#041f29_100%)] shadow-[0_36px_100px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            <div className="h-px w-full bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)]" />

            <div className="grid lg:grid-cols-[240px_minmax(0,1fr)_280px]">
              {/* Categories */}
              <div className="border-b border-white/10 bg-black/20 p-3.5 lg:border-b-0 lg:border-r lg:border-white/10">
                <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]/90">
                  Categories
                </p>
                <div className="space-y-1">
                  <Link
                    href="/business-launch"
                    className="group flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left text-slate-200 transition duration-200 hover:bg-white/8 hover:text-white"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/8 text-[#d4af37]">
                      <Megaphone className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold leading-snug">
                        Business Launch
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-4 text-slate-400">
                        Brand, website, and launch marketing for a new company.
                      </span>
                    </span>
                  </Link>
                  {menuCategories.map((category) => {
                    const active = category.id === activeCategory;
                    const Icon = categoryIcons[category.id];
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onMouseEnter={() => selectCategory(category.id)}
                        onFocus={() => selectCategory(category.id)}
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
                            {category.label}
                          </span>
                          <span
                            className={`mt-0.5 block line-clamp-2 text-[11px] leading-4 ${
                              active ? "text-[#073646]/70" : "text-slate-400"
                            }`}
                          >
                            {category.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service cards with images */}
              <div className="flex max-h-[min(72vh,620px)] flex-col p-4 sm:p-5">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <CategoryIcon className="h-4 w-4 text-[#d4af37]" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                        {activeMeta?.label}
                      </p>
                    </div>
                    <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-300">
                      {activeMeta?.description}
                    </p>
                  </div>
                  <Link
                    href={
                      activeCategory === "visa"
                        ? "/services#visa-services"
                        : `/services#${activeCategory}`
                    }
                    className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#d4af37]/5 hover:text-[#f5dfa1]"
                  >
                    View all
                  </Link>
                </div>

                <div className="grid flex-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
                  <AnimatePresence mode="wait">
                    {activeItems.map((item, index) => {
                      const isFeatured = featuredItem?.href === item.href;
                      return (
                        <motion.div
                          key={`${activeCategory}-${item.href}`}
                          initial={
                            shouldReduceMotion ? false : { opacity: 0, y: 8 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.03, duration: 0.2 }}
                        >
                          <Link
                            href={item.href}
                            onMouseEnter={() => setFeaturedHref(item.href)}
                            onFocus={() => setFeaturedHref(item.href)}
                            className={`group flex h-full gap-3 overflow-hidden rounded-2xl border p-2.5 transition duration-200 ${
                              isFeatured
                                ? "border-[#d4af37]/55 bg-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
                                : "border-white/10 bg-white/[0.035] hover:border-[#d4af37]/35 hover:bg-white/[0.07]"
                            }`}
                          >
                            <div className="relative h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-20">
                              <SafeImage
                                src={item.image}
                                alt={item.title}
                                fill
                                sizes="80px"
                                className="object-cover transition duration-500 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#041f29]/45 to-transparent" />
                            </div>
                            <div className="min-w-0 flex-1 py-0.5">
                              <p className="line-clamp-2 text-sm font-semibold leading-snug text-white transition group-hover:text-[#f5dfa1]">
                                {item.title}
                              </p>
                              <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-slate-400">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="text-xs text-slate-400">
                    Premium visa pathways + Qatar business consultancy.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-4 py-2 text-sm font-semibold text-[#073646] transition hover:bg-white"
                  >
                    Free consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Featured preview */}
              <div className="hidden border-t border-white/10 p-4 lg:block lg:border-l lg:border-t-0 lg:border-white/10 lg:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f5dfa1]/90">
                  Featured service
                </p>
                {featuredItem ? (
                  <Link
                    href={featuredItem.href}
                    className="group mt-3 block overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/25"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <SafeImage
                        key={featuredItem.href}
                        src={featuredItem.image}
                        alt={featuredItem.title}
                        fill
                        sizes="280px"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#03161d] via-[#03161d]/45 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
                          {activeMeta?.label}
                        </p>
                        <p className="mt-2 font-heading text-xl leading-tight text-white">
                          {featuredItem.title}
                        </p>
                        <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-300">
                          {featuredItem.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#f5dfa1]">
                          Open service
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ) : null}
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
        href="/services"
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
        Services
        <ChevronDown
          className={`h-4 w-4 transition duration-300 ${open ? "rotate-180" : ""}`}
        />
      </Link>

      {mounted ? createPortal(panel, document.body) : null}
    </div>
  );
}

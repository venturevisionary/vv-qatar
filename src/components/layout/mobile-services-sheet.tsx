"use client";

import Link from "next/link";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  FileBadge2,
  Megaphone,
  Plane,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  businessServiceCategories,
  businessServices,
  getVisaServiceHighlights,
} from "@/data/business-services";
import { SafeImage } from "@/components/shared/safe-image";
import { easeSoft } from "@/lib/motion";

type SheetCategoryId = "visa" | (typeof businessServiceCategories)[number]["id"];

type MobileServicesSheetProps = {
  open: boolean;
  onClose: () => void;
};

const categoryIcons: Record<SheetCategoryId, LucideIcon> = {
  visa: Plane,
  "business-setup": Building2,
  "corporate-pro": FileBadge2,
  hr: Users,
  "intellectual-property": Scale,
  support: ShieldCheck,
  other: BriefcaseBusiness,
};

const sheetCategories: {
  id: SheetCategoryId;
  label: string;
  short: string;
  description: string;
}[] = [
  {
    id: "visa",
    label: "Visa Consultancy",
    short: "Visa",
    description: "Study, work, visit & migration pathways.",
  },
  ...businessServiceCategories.map((category) => ({
    id: category.id as SheetCategoryId,
    label: category.label,
    short: category.label.replace(/ Consultancy| Services/gi, "").trim(),
    description: category.description,
  })),
];

export function MobileServicesSheet({ open, onClose }: MobileServicesSheetProps) {
  const [activeCategory, setActiveCategory] =
    useState<SheetCategoryId>("business-setup");
  const shouldReduceMotion = useReducedMotion();
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const visaServices = useMemo(() => getVisaServiceHighlights(), []);

  const activeItems = useMemo(() => {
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

  const activeMeta = sheetCategories.find((item) => item.id === activeCategory);
  const ActiveIcon = categoryIcons[activeCategory] ?? BriefcaseBusiness;
  const featured = activeItems[0] ?? null;
  const restItems = activeItems.slice(1);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    const node = chipRefs.current[activeCategory];
    if (!node) return;
    node.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeCategory, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close services menu"
            className="fixed inset-0 z-[60] bg-[#020c11]/72 backdrop-blur-[3px]"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: easeSoft }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Browse services by category"
            className="fixed inset-x-0 bottom-0 z-[70] flex max-h-[min(92vh,820px)] flex-col overflow-hidden rounded-t-[2rem] border border-[#d4af37]/40 shadow-[0_-40px_120px_rgba(0,0,0,0.55)]"
            style={{
              background:
                "linear-gradient(165deg, #073646 0%, #052833 28%, #041f29 62%, #021418 100%)",
            }}
            initial={
              shouldReduceMotion
                ? false
                : { y: "110%", opacity: 0.75, scale: 0.97 }
            }
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={
              shouldReduceMotion
                ? undefined
                : { y: "110%", opacity: 0.85, scale: 0.98 }
            }
            transition={{ type: "spring", stiffness: 380, damping: 34, mass: 0.9 }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <motion.div
                className="absolute -left-16 top-8 h-44 w-44 rounded-full bg-[#087d8c]/25 blur-3xl"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { x: [0, 18, 0], opacity: [0.35, 0.55, 0.35] }
                }
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -right-10 top-0 h-52 w-52 rounded-full bg-[#d4af37]/18 blur-3xl"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, 16, 0], opacity: [0.25, 0.45, 0.25] }
                }
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)]" />
            </div>

            {/* Header */}
            <div className="relative shrink-0 px-4 pt-3">
              <motion.span
                aria-hidden
                className="mx-auto mb-3 block h-1.5 w-12 rounded-full bg-white/30"
                initial={shouldReduceMotion ? false : { scaleX: 0.4, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 0.05, duration: 0.35, ease: easeSoft }}
              />

              <div className="mb-4 flex items-start justify-between gap-3">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06, duration: 0.42, ease: easeSoft }}
                  className="min-w-0"
                >
                  <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/12 px-2.5 py-1">
                    <Sparkles className="h-3 w-3 text-[#f5dfa1]" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f5dfa1]">
                      Premium desk
                    </span>
                  </div>
                  <h2 className="font-heading text-[1.55rem] leading-none text-white">
                    Our Services
                  </h2>
                  <p className="mt-1.5 max-w-[17rem] text-sm leading-5 text-slate-300">
                    Choose a pathway, visa, business, PRO, HR & more.
                  </p>
                </motion.div>

                <motion.button
                  type="button"
                  onClick={onClose}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.88, rotate: 90 }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <Link
                href="/business-launch"
                onClick={onClose}
                className="mb-3 flex items-center gap-3 rounded-2xl border border-[#d4af37]/40 bg-[#d4af37] px-3.5 py-3 text-[#073646]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#073646]/10">
                  <Megaphone className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">Business Launch</span>
                  <span className="mt-0.5 block text-xs leading-4 text-[#073646]/75">
                    Brand, website, and launch, from the name to the first month.
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>

              <LayoutGroup id="mobile-services-cats">
                <motion.div
                  className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.4, ease: easeSoft }}
                >
                  {sheetCategories.map((category, index) => {
                    const active = category.id === activeCategory;
                    const Icon = categoryIcons[category.id] ?? BriefcaseBusiness;
                    return (
                      <motion.button
                        key={category.id}
                        ref={(node) => {
                          chipRefs.current[category.id] = node;
                        }}
                        type="button"
                        onClick={() => setActiveCategory(category.id)}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 12, scale: 0.92 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          delay: 0.14 + index * 0.04,
                          duration: 0.36,
                          ease: easeSoft,
                        }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                        className={`relative shrink-0 overflow-hidden rounded-2xl px-3.5 py-2.5 text-left ${
                          active ? "text-[#073646]" : "text-slate-200"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="mobile-service-cat-pill"
                            className="absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,#f5dfa1,#d4af37)] shadow-[0_12px_28px_rgba(212,175,55,0.35)]"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                            }}
                          />
                        ) : (
                          <span className="absolute inset-0 rounded-2xl border border-white/12 bg-white/[0.06]" />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-xl ${
                              active
                                ? "bg-[#073646]/15 text-[#073646]"
                                : "bg-white/10 text-[#d4af37]"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-[12px] font-semibold whitespace-nowrap">
                            {category.short}
                          </span>
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </LayoutGroup>
            </div>

            {/* Body */}
            <div className="relative mt-3 flex min-h-0 flex-1 flex-col px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCategory}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 18, filter: "blur(6px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, y: -10, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.32, ease: easeSoft }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,#0a8a9a,#073646)] text-[#f5dfa1] shadow-[0_10px_24px_rgba(8,125,140,0.35)]">
                        <ActiveIcon className="h-[1.05rem] w-[1.05rem]" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-heading text-lg leading-none text-white">
                          {activeMeta?.label}
                        </p>
                        <p className="mt-1 line-clamp-1 text-[11px] text-slate-400">
                          {activeMeta?.description}
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/services"
                      onClick={onClose}
                      className="shrink-0 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 py-1.5 text-[11px] font-semibold text-[#f5dfa1] transition hover:bg-[#d4af37] hover:text-[#073646]"
                    >
                      All
                    </Link>
                  </div>

                  <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain pb-2">
                    {featured ? (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, scale: 0.96, y: 12 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.42, ease: easeSoft }}
                      >
                        <Link
                          href={featured.href}
                          onClick={onClose}
                          className="group relative block overflow-hidden rounded-[1.35rem] border border-[#d4af37]/30 shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
                        >
                          <div className="relative h-40 w-full">
                            <SafeImage
                              src={featured.image}
                              alt={featured.title}
                              fill
                              sizes="100vw"
                              className="object-cover transition duration-700 group-active:scale-105"
                            />
                            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,22,29,0.15)_0%,rgba(3,22,29,0.55)_45%,rgba(3,22,29,0.94)_100%)]" />
                            <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)]" />
                            <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f5dfa1] backdrop-blur-md">
                              Featured
                            </span>
                          </div>
                          <div className="absolute inset-x-0 bottom-0 p-3.5">
                            <p className="font-heading text-xl leading-tight text-white">
                              {featured.title}
                            </p>
                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-300">
                              {featured.description}
                            </p>
                            <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5dfa1]">
                              Explore service
                              <ArrowRight className="h-3.5 w-3.5 transition group-active:translate-x-1" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    ) : null}

                    {restItems.map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 16, scale: 0.97 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          delay: shouldReduceMotion ? 0 : 0.08 + index * 0.05,
                          duration: 0.38,
                          ease: easeSoft,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="group flex gap-3 overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.05] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition active:scale-[0.985] active:border-[#d4af37]/45 active:bg-white/[0.09]"
                        >
                          <div className="relative h-[4.4rem] w-[4.4rem] shrink-0 overflow-hidden rounded-[1rem]">
                            <SafeImage
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="72px"
                              className="object-cover transition duration-500 group-active:scale-110"
                            />
                            <span className="absolute inset-0 bg-gradient-to-t from-[#041f29]/5 to-transparent" />
                            <span className="absolute bottom-1.5 left-1.5 rounded-md bg-[#041f29]/75 px-1.5 py-0.5 text-[9px] font-semibold text-[#f5dfa1] backdrop-blur-sm">
                              {String(index + 2).padStart(2, "0")}
                            </span>
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col justify-center py-0.5">
                            <p className="line-clamp-2 text-sm font-semibold leading-5 text-white">
                              {item.title}
                            </p>
                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-400">
                              {item.description}
                            </p>
                            <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#d4af37]">
                              Open
                              <ArrowRight className="h-3 w-3 transition group-active:translate-x-0.5" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4, ease: easeSoft }}
                className="shrink-0 pt-3"
              >
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(135deg,#f5dfa1,#d4af37_55%,#c49a2a)] px-4 py-3.5 text-sm font-semibold text-[#073646] shadow-[0_16px_36px_rgba(212,175,55,0.35)] transition active:scale-[0.98]"
                >
                  {!shouldReduceMotion ? (
                    <motion.span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-white/35"
                      animate={{ left: ["-35%", "130%"] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        repeatDelay: 2.2,
                        ease: "easeInOut",
                      }}
                    />
                  ) : null}
                  <span className="relative">Book free consultation</span>
                  <ArrowRight className="relative h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

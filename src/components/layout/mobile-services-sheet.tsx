"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { useMemo, useState } from "react";

import {
  businessServiceCategories,
  businessServices,
  getVisaServiceHighlights,
} from "@/data/business-services";
import { SafeImage } from "@/components/shared/safe-image";

type SheetCategoryId = "visa" | (typeof businessServiceCategories)[number]["id"];

type MobileServicesSheetProps = {
  open: boolean;
  onClose: () => void;
};

const sheetCategories: {
  id: SheetCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: "visa",
    label: "Visa Consultancy",
    description: "Study, work, visit, and migration pathways.",
  },
  ...businessServiceCategories.map((category) => ({
    id: category.id,
    label: category.label,
    description: category.description,
  })),
];

export function MobileServicesSheet({ open, onClose }: MobileServicesSheetProps) {
  const [activeCategory, setActiveCategory] = useState<SheetCategoryId>("business-setup");
  const shouldReduceMotion = useReducedMotion();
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

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close services menu"
            className="fixed inset-0 z-[60] bg-[#03161d]/55 backdrop-blur-[2px]"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Browse services by category"
            className="fixed inset-x-0 bottom-0 z-[70] max-h-[min(88vh,720px)] overflow-hidden rounded-t-[1.75rem] border border-[#d4af37]/30 bg-[#041f29] shadow-[0_-24px_80px_rgba(0,0,0,0.45)]"
            initial={shouldReduceMotion ? false : { y: "100%" }}
            animate={{ y: 0 }}
            exit={shouldReduceMotion ? undefined : { y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
                  Services
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Pick a category to see every service inside.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#d4af37] hover:text-[#f5dfa1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid max-h-[calc(min(88vh,720px)-4.5rem)] overflow-hidden sm:grid-cols-[0.95fr_1.15fr]">
              <div className="overflow-y-auto border-b border-white/10 p-3 sm:border-b-0 sm:border-r sm:border-white/10">
                {sheetCategories.map((category) => {
                  const active = category.id === activeCategory;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      className={`mb-1.5 flex w-full items-center justify-between rounded-2xl px-3.5 py-3 text-left transition ${
                        active
                          ? "bg-[#d4af37] text-[#073646]"
                          : "text-slate-200 hover:bg-white/8"
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-semibold">{category.label}</span>
                        <span
                          className={`mt-0.5 block text-[11px] leading-4 ${
                            active ? "text-[#073646]/75" : "text-slate-400"
                          }`}
                        >
                          {category.description}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition ${
                          active ? "-rotate-90 text-[#073646]" : "text-slate-500"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex min-h-0 flex-col overflow-hidden p-3 sm:p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
                      {activeMeta?.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {activeItems.length} services in this category
                    </p>
                  </div>
                  <Link
                    href="/services"
                    onClick={onClose}
                    className="text-xs font-semibold text-white hover:text-[#d4af37]"
                  >
                    All services
                  </Link>
                </div>

                <div className="flex-1 space-y-2 overflow-y-auto pb-3">
                  {activeItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-2.5 transition hover:border-[#d4af37]/4 hover:bg-white/10"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 py-0.5">
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  href="/contact"
                  onClick={onClose}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-4 py-3 text-sm font-semibold text-[#073646]"
                >
                  Free consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

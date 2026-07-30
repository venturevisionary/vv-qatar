"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  BriefcaseBusiness,
  Building2,
  CircleEllipsis,
  FileCheck2,
  Globe2,
  Home,
  Info,
  Mail,
} from "lucide-react";

const primaryItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: BriefcaseBusiness },
  { href: "/countries", label: "Countries", icon: Globe2 },
];

const moreItems = [
  { href: "/about", label: "About Us", icon: Info },
  { href: "/visa-types", label: "Visa Types", icon: FileCheck2 },
  { href: "/embassies", label: "Embassies", icon: Building2 },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function MobileBottomNav() {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (current) => {
    if (isMoreOpen) {
      setIsVisible(true);
      return;
    }

    const previous = scrollY.getPrevious() ?? 0;

    if (current < 80 || current < previous - 4) {
      setIsVisible(true);
    } else if (current > previous + 4) {
      setIsVisible(false);
    }
  });

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { y: 120, opacity: 0 }}
      animate={{
        y: isVisible || isMoreOpen ? 0 : 120,
        opacity: isVisible || isMoreOpen ? 1 : 0,
      }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 340, damping: 30, mass: 0.8 }
      }
      className="fixed inset-x-0 bottom-3 z-50 px-3 md:hidden"
    >
      <div className="relative mx-auto max-w-[390px]">
        <AnimatePresence>
          {isMoreOpen ? (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              className="absolute bottom-[calc(100%+10px)] right-0 w-56 origin-bottom-right overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#073646]/98 p-2 shadow-[0_20px_55px_rgba(3,29,38,0.35)] backdrop-blur-xl"
            >
              {moreItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.045 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsMoreOpen(false)}
                    className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-white hover:bg-[#087d8c]/50 hover:text-[#f5dfa1]"
                  >
                    <item.icon className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/eligibility"
                onClick={() => setIsMoreOpen(false)}
                className="mt-1 flex items-center justify-center rounded-2xl bg-[#d4af37] px-4 py-3 text-sm font-semibold text-[#073646]"
              >
                Free Eligibility Check
              </Link>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <svg
          aria-hidden="true"
          viewBox="0 0 390 92"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_18px_24px_rgba(3,29,38,0.38)]"
        >
          <defs>
            <linearGradient id="mobile-dock-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a5665" stopOpacity="0.98" />
              <stop offset="48%" stopColor="#073f50" stopOpacity="0.99" />
              <stop offset="100%" stopColor="#052e3c" />
            </linearGradient>
            <linearGradient id="mobile-dock-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.18" />
              <stop offset="22%" stopColor="#f5dfa1" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#d4af37" stopOpacity="0.3" />
              <stop offset="78%" stopColor="#f5dfa1" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            d="M34 1H146C157 1 162 5 167 14C173 24 181 28 195 28C209 28 217 24 223 14C228 5 233 1 244 1H356C374 1 389 16 389 34V58C389 76 374 91 356 91H34C16 91 1 76 1 58V34C1 16 16 1 34 1Z"
            fill="url(#mobile-dock-fill)"
            stroke="url(#mobile-dock-stroke)"
            strokeWidth="1.5"
          />
          <path
            d="M36 5H145C154 5 158 8 163 17"
            fill="none"
            stroke="#ffffff"
            strokeLinecap="round"
            strokeOpacity="0.1"
          />
          <path
            d="M227 17C232 8 236 5 245 5H354"
            fill="none"
            stroke="#ffffff"
            strokeLinecap="round"
            strokeOpacity="0.1"
          />
        </svg>

        <nav
          aria-label="Mobile navigation"
          className="relative grid grid-cols-4 px-2 py-3"
        >
          {primaryItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 flex-col items-center gap-1.5 text-[11px] font-semibold text-slate-100"
            >
              <motion.span
                whileTap={shouldReduceMotion ? undefined : { scale: 0.88 }}
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.04 }}
                transition={{ type: "spring", stiffness: 430, damping: 22 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/25 bg-gradient-to-b from-[#0b6471] to-[#073646] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] group-hover:border-[#d4af37] group-hover:text-[#f5dfa1]"
              >
                <item.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </motion.span>
              <span className="truncate">{item.label}</span>
            </Link>
          ))}

          <button
            type="button"
            aria-expanded={isMoreOpen}
            aria-label="Open more navigation options"
            onClick={() => setIsMoreOpen((open) => !open)}
            className="group flex min-w-0 flex-col items-center gap-1.5 text-[11px] font-semibold text-slate-100"
          >
            <motion.span
              animate={isMoreOpen && !shouldReduceMotion ? { rotate: 90, scale: 1.06 } : {}}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.88 }}
              transition={{ type: "spring", stiffness: 430, damping: 22 }}
              className={`flex h-11 w-11 items-center justify-center rounded-full border bg-gradient-to-b from-[#0b6471] to-[#073646] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] ${
                isMoreOpen
                  ? "border-[#d4af37] text-[#f5dfa1]"
                  : "border-[#d4af37]/25 group-hover:border-[#d4af37] group-hover:text-[#f5dfa1]"
              }`}
            >
              <CircleEllipsis className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </motion.span>
            <span>More</span>
          </button>
        </nav>
      </div>
    </motion.div>
  );
}

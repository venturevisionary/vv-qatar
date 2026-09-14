"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BriefcaseBusiness,
  CircleEllipsis,
  FileCheck2,
  Globe2,
  Home,
  Info,
  Mail,
  Newspaper,
  Sparkles,
} from "lucide-react";

import { MobileServicesSheet } from "@/components/layout/mobile-services-sheet";

const moreItems = [
  { href: "/about", label: "About Us", icon: Info },
  { href: "/visa-types", label: "Visa Types", icon: FileCheck2 },
  { href: "/blog", label: "News & Blog", icon: Newspaper },
  { href: "/career", label: "Career", icon: Sparkles },
  { href: "/contact", label: "Contact", icon: Mail },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavIconShell({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
        active
          ? "border-[#d4af37] bg-[linear-gradient(180deg,#0b7582,#073646)] text-[#f5dfa1] shadow-[0_8px_20px_rgba(212,175,55,0.22)]"
          : "border-white/10 bg-white/5 text-white"
      }`}
    >
      {children}
    </span>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname() || "/";
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const moreActive = moreItems.some((item) => isActivePath(pathname, item.href));
  const homeActive = isActivePath(pathname, "/");
  const countriesActive = isActivePath(pathname, "/countries");
  const servicesActive =
    isServicesOpen ||
    isActivePath(pathname, "/services") ||
    pathname.startsWith("/visa-types");

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <MobileServicesSheet
        open={isServicesOpen}
        onClose={() => setIsServicesOpen(false)}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(7,54,70,0.18))]" />

      <div className="relative mx-auto w-full max-w-lg px-3 pb-[max(0.55rem,env(safe-area-inset-bottom))] pt-1">
        <AnimatePresence>
          {isMoreOpen ? (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              className="absolute bottom-[calc(100%+8px)] right-3 w-[min(15.5rem,calc(100vw-1.5rem))] origin-bottom-right overflow-hidden rounded-[1.35rem] border border-[#d4af37]/35 bg-[#073646]/97 p-2 shadow-[0_22px_60px_rgba(3,29,38,0.4)] backdrop-blur-xl"
            >
              {moreItems.map((item, index) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMoreOpen(false)}
                      className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold transition ${
                        active
                          ? "bg-[#d4af37]/15 text-[#f5dfa1]"
                          : "text-white hover:bg-[#087d8c]/45 hover:text-[#f5dfa1]"
                      }`}
                    >
                      <item.icon className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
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

        <nav
          aria-label="Mobile navigation"
          className="relative grid grid-cols-4 gap-1 rounded-[1.55rem] border border-[#d4af37]/25 bg-[#073646]/96 px-1.5 py-2 shadow-[0_-8px_36px_rgba(3,29,38,0.35)] backdrop-blur-xl"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)] opacity-70"
          />

          <Link
            href="/"
            onClick={() => {
              setIsMoreOpen(false);
              setIsServicesOpen(false);
            }}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold tracking-wide transition ${
              homeActive ? "text-[#f5dfa1]" : "text-slate-200/90"
            }`}
          >
            <motion.span whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}>
              <NavIconShell active={homeActive}>
                <Home className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              </NavIconShell>
            </motion.span>
            <span className="truncate leading-none">Home</span>
          </Link>

          <button
            type="button"
            aria-expanded={isServicesOpen}
            aria-label="Browse services by category"
            onClick={() => {
              setIsMoreOpen(false);
              setIsServicesOpen((open) => !open);
            }}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold tracking-wide transition ${
              servicesActive ? "text-[#f5dfa1]" : "text-slate-200/90"
            }`}
          >
            <motion.span whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}>
              <NavIconShell active={servicesActive}>
                <BriefcaseBusiness className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              </NavIconShell>
            </motion.span>
            <span className="leading-none">Services</span>
          </button>

          <Link
            href="/countries"
            onClick={() => {
              setIsMoreOpen(false);
              setIsServicesOpen(false);
            }}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold tracking-wide transition ${
              countriesActive ? "text-[#f5dfa1]" : "text-slate-200/90"
            }`}
          >
            <motion.span whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}>
              <NavIconShell active={countriesActive}>
                <Globe2 className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              </NavIconShell>
            </motion.span>
            <span className="truncate leading-none">Countries</span>
          </Link>

          <button
            type="button"
            aria-expanded={isMoreOpen}
            aria-label="Open more navigation options"
            onClick={() => {
              setIsServicesOpen(false);
              setIsMoreOpen((open) => !open);
            }}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold tracking-wide transition ${
              isMoreOpen || moreActive ? "text-[#f5dfa1]" : "text-slate-200/90"
            }`}
          >
            <motion.span
              animate={isMoreOpen && !shouldReduceMotion ? { rotate: 90 } : { rotate: 0 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              <NavIconShell active={isMoreOpen || moreActive}>
                <CircleEllipsis className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              </NavIconShell>
            </motion.span>
            <span className="leading-none">More</span>
          </button>
        </nav>
      </div>
    </div>
  );
}

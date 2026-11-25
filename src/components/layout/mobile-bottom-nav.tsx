"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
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

import { MobileCountriesSheet } from "@/components/layout/mobile-countries-sheet";
import { MobileNewsSheet } from "@/components/layout/mobile-news-sheet";
import { MobileServicesSheet } from "@/components/layout/mobile-services-sheet";
import type { BlogArticle } from "@/data/blog";
import { easeSoft } from "@/lib/motion";

const moreItems = [
  { href: "/about", label: "About Us", icon: Info },
  { href: "/visa-types", label: "Visa Types", icon: FileCheck2 },
  { href: "/career", label: "Career", icon: Sparkles },
  { href: "/contact", label: "Contact", icon: Mail },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavIconShell({
  active,
  pulse,
  children,
}: {
  active: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span className="relative flex h-10 w-10 items-center justify-center">
      {pulse ? (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[#d4af37]/35"
          animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
      ) : null}
      {active ? (
        <motion.span
          layoutId="mobile-nav-active-ring"
          className="absolute inset-0 rounded-full border border-[#d4af37] bg-[linear-gradient(180deg,#0b8590,#073646)] shadow-[0_8px_22px_rgba(212,175,55,0.28)]"
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
        />
      ) : (
        <span className="absolute inset-0 rounded-full border border-white/12 bg-white/[0.06]" />
      )}
      <span
        className={`relative z-10 transition ${
          active ? "text-[#f5dfa1]" : "text-white"
        }`}
      >
        {children}
      </span>
    </span>
  );
}

export function MobileBottomNav({
  blogPosts = [],
}: {
  blogPosts?: BlogArticle[];
}) {
  const pathname = usePathname() || "/";
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isCountriesOpen, setIsCountriesOpen] = useState(false);
  const [isNewsOpen, setIsNewsOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const shouldReduceMotion = useReducedMotion();

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setIsServicesOpen(false);
    setIsCountriesOpen(false);
    setIsNewsOpen(false);
    setIsMoreOpen(false);
  }

  const moreActive = moreItems.some((item) => isActivePath(pathname, item.href));
  const homeActive = isActivePath(pathname, "/");
  const countriesActive =
    isCountriesOpen || isActivePath(pathname, "/countries");
  const servicesActive =
    isServicesOpen ||
    isActivePath(pathname, "/services") ||
    pathname.startsWith("/visa-types") ||
    pathname.startsWith("/business-launch");
  const newsActive = isNewsOpen || isActivePath(pathname, "/blog");

  const closeServices = useCallback(() => setIsServicesOpen(false), []);
  const closeCountries = useCallback(() => setIsCountriesOpen(false), []);
  const closeNews = useCallback(() => setIsNewsOpen(false), []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <MobileServicesSheet open={isServicesOpen} onClose={closeServices} />
      <MobileCountriesSheet open={isCountriesOpen} onClose={closeCountries} />
      <MobileNewsSheet
        open={isNewsOpen}
        onClose={closeNews}
        articles={blogPosts}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(2,12,17,0.35))]" />

      <div className="relative mx-auto w-full max-w-lg px-3 pb-[max(0.55rem,env(safe-area-inset-bottom))] pt-1">
        <AnimatePresence>
          {isMoreOpen ? (
            <motion.div
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.92 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className="absolute bottom-[calc(100%+12px)] right-3 w-[min(16.5rem,calc(100vw-1.5rem))] origin-bottom-right overflow-hidden rounded-[1.5rem] border border-[#d4af37]/4 bg-[linear-gradient(165deg,#084552,#073646_55%,#052833)] p-2 shadow-[0_28px_70px_rgba(3,29,38,0.5)] backdrop-blur-xl"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.18),transparent_70%)]"
              />
              <p className="relative mb-1 px-3 pt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f5dfa1]/85">
                More
              </p>
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.02, duration: 0.3, ease: easeSoft }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsMoreOpen(false);
                    setIsServicesOpen(false);
                    setIsCountriesOpen(false);
                    setIsNewsOpen(true);
                  }}
                  className={`relative flex w-full items-center gap-3 overflow-hidden rounded-2xl px-3.5 py-3 text-left text-sm font-semibold transition ${
                    newsActive
                      ? "text-[#f5dfa1]"
                      : "text-white hover:bg-white/8 hover:text-[#f5dfa1]"
                  }`}
                >
                  {newsActive ? (
                    <span className="absolute inset-0 bg-[#d4af37]/15" />
                  ) : null}
                  <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-white/8 text-[#d4af37]">
                    <Newspaper className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="relative z-10">Insights</span>
                </button>
              </motion.div>
              {moreItems.map((item, index) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 + index * 0.045,
                      duration: 0.3,
                      ease: easeSoft,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMoreOpen(false)}
                      className={`relative flex items-center gap-3 overflow-hidden rounded-2xl px-3.5 py-3 text-sm font-semibold transition ${
                        active
                          ? "text-[#f5dfa1]"
                          : "text-white hover:bg-white/8 hover:text-[#f5dfa1]"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="mobile-more-active"
                          className="absolute inset-0 bg-[#d4af37]/15"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      ) : null}
                      <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-white/8 text-[#d4af37]">
                        <item.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.3, ease: easeSoft }}
              >
                <Link
                  href="/eligibility"
                  onClick={() => setIsMoreOpen(false)}
                  className="mt-1.5 flex items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#f5dfa1,#d4af37)] px-4 py-3 text-sm font-semibold text-[#073646] shadow-[0_12px_28px_rgba(212,175,55,0.3)]"
                >
                  Free Eligibility Check
                </Link>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <LayoutGroup id="mobile-bottom-nav">
          <motion.nav
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? false : { y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 360, damping: 28, delay: 0.04 }}
            className="relative grid grid-cols-4 gap-1 overflow-hidden rounded-[1.65rem] border border-[#d4af37]/3 bg-[#073646]/97 px-1.5 py-2 shadow-[0_-10px_40px_rgba(3,29,38,0.42)] backdrop-blur-xl"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,#f5dfa1,transparent)]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -top-8 left-1/2 h-16 w-24 -translate-x-1/2 rounded-full bg-[#d4af37]/15 blur-2xl"
            />

            <Link
              href="/"
              onClick={() => {
                setIsMoreOpen(false);
                setIsServicesOpen(false);
                setIsCountriesOpen(false);
                setIsNewsOpen(false);
              }}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold tracking-wide transition ${
                homeActive ? "text-[#f5dfa1]" : "text-slate-200/90"
              }`}
            >
              <motion.span whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}>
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
                setIsCountriesOpen(false);
                setIsNewsOpen(false);
                setIsServicesOpen((open) => !open);
              }}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold tracking-wide transition ${
                servicesActive ? "text-[#f5dfa1]" : "text-slate-200/90"
              }`}
            >
              <motion.span
                animate={
                  isServicesOpen && !shouldReduceMotion
                    ? { y: -3, scale: 1.08 }
                    : { y: 0, scale: 1 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
              >
                <NavIconShell
                  active={servicesActive}
                  pulse={isServicesOpen && !shouldReduceMotion}
                >
                  <BriefcaseBusiness
                    className="h-4 w-4"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </NavIconShell>
              </motion.span>
              <span className="leading-none">Services</span>
            </button>

            <button
              type="button"
              aria-expanded={isCountriesOpen}
              aria-label="Browse countries by continent"
              onClick={() => {
                setIsMoreOpen(false);
                setIsServicesOpen(false);
                setIsNewsOpen(false);
                setIsCountriesOpen((open) => !open);
              }}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold tracking-wide transition ${
                countriesActive ? "text-[#f5dfa1]" : "text-slate-200/90"
              }`}
            >
              <motion.span
                animate={
                  isCountriesOpen && !shouldReduceMotion
                    ? { y: -3, scale: 1.08 }
                    : { y: 0, scale: 1 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
              >
                <NavIconShell
                  active={countriesActive}
                  pulse={isCountriesOpen && !shouldReduceMotion}
                >
                  <Globe2 className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                </NavIconShell>
              </motion.span>
              <span className="truncate leading-none">Countries</span>
            </button>

            <button
              type="button"
              aria-expanded={isMoreOpen}
              aria-label="Open more navigation options"
              onClick={() => {
                setIsServicesOpen(false);
                setIsCountriesOpen(false);
                setIsNewsOpen(false);
                setIsMoreOpen((open) => !open);
              }}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold tracking-wide transition ${
                isMoreOpen || moreActive ? "text-[#f5dfa1]" : "text-slate-200/90"
              }`}
            >
              <motion.span
                animate={
                  isMoreOpen && !shouldReduceMotion ? { rotate: 90 } : { rotate: 0 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                <NavIconShell active={isMoreOpen || moreActive}>
                  <CircleEllipsis
                    className="h-4 w-4"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </NavIconShell>
              </motion.span>
              <span className="leading-none">More</span>
            </button>
          </motion.nav>
        </LayoutGroup>
      </div>
    </div>
  );
}

import Link from "next/link";

import { CountriesNavMenu } from "@/components/layout/countries-nav-menu";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { getGlobalContent, getPopularCountries } from "@/lib/content";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/visa-types", label: "Visa Types" },
  { href: "/blog", label: "News" },
  { href: "/embassies", label: "Embassies" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const [menuCountries, globalContent] = await Promise.all([
    getPopularCountries(),
    getGlobalContent(),
  ]);

  return (
    <>
      <header className="site-header-chrome fixed inset-x-0 top-0 z-50">
        <div className="site-header-accent" aria-hidden="true" />
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
          <Link href="/" className="group flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/55 bg-[#0a2f3a] text-sm font-semibold tracking-wide text-[#f5dfa1] shadow-[0_0_0_1px_rgba(212,175,55,0.12)] transition group-hover:border-[#d4af37] group-hover:bg-[#d4af37]/15 sm:h-10 sm:w-10">
              VV
            </span>
            <span className="hidden min-w-0 flex-col leading-none min-[360px]:flex">
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d4af37]/90 sm:inline">
                Official site
              </span>
              <span className="font-display truncate text-lg leading-none text-white transition group-hover:text-[#f5dfa1] sm:mt-1 sm:text-2xl">
                {globalContent.siteConfig.name}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/25 px-2 py-1.5 text-sm text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] md:flex">
            {navItems.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-[#d4af37]"
              >
                {item.label}
              </Link>
            ))}
            <CountriesNavMenu countries={menuCountries} />
            {navItems.slice(3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-[#d4af37]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/eligibility"
            className="shrink-0 rounded-full border border-[#d4af37]/60 bg-[#d4af37] px-3 py-2 text-xs font-semibold text-[#073646] shadow-[0_8px_24px_rgba(212,175,55,0.22)] transition hover:bg-white sm:px-4 sm:text-sm"
          >
            <span className="sm:hidden">Check Visa</span>
            <span className="hidden sm:inline">Free Eligibility Check</span>
          </Link>
        </div>
      </header>
      <div className="site-header-offset" aria-hidden="true" />
      <MobileBottomNav />
    </>
  );
}

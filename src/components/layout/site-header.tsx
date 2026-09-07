import Link from "next/link";

import { CountriesNavMenu } from "@/components/layout/countries-nav-menu";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { BrandLogo } from "@/components/shared/brand-logo";
import { getPopularCountries } from "@/lib/content";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/visa-types", label: "Visa Types" },
  { href: "/blog", label: "News" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const menuCountries = await getPopularCountries();

  return (
    <>
      <header className="site-header-chrome fixed inset-x-0 top-0 z-50">
        <div className="site-header-accent" aria-hidden="true" />
        <div className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5 lg:px-8">
          <BrandLogo priority size="header" />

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
            className="shrink-0 rounded-full border border-[#d4af37]/60 bg-[#d4af37] px-2.5 py-1.5 text-[11px] font-semibold leading-none text-[#073646] shadow-[0_8px_24px_rgba(212,175,55,0.22)] transition hover:bg-white sm:px-4 sm:py-2 sm:text-sm sm:leading-normal"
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

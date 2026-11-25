import Link from "next/link";

import { CountriesNavMenu } from "@/components/layout/countries-nav-menu";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { NewsNavMenu } from "@/components/layout/news-nav-menu";
import { ServicesNavMenu } from "@/components/layout/services-nav-menu";
import { BrandLogo } from "@/components/shared/brand-logo";
import { getBlogPosts, getPopularCountries } from "@/lib/content";

const leftNav = [{ href: "/about", label: "About" }];
const rightNav = [
  { href: "/business-launch", label: "Business Launch" },
  { href: "/visa-types", label: "Visa Types" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const [menuCountries, blogPosts] = await Promise.all([
    getPopularCountries(),
    getBlogPosts(),
  ]);

  return (
    <>
      <header className="site-header-chrome fixed inset-x-0 top-0 z-50 flex flex-col justify-center overflow-visible">
        <div className="site-header-accent shrink-0" aria-hidden="true" />
        <div className="relative z-50 mx-auto flex w-full min-w-0 max-w-7xl flex-1 items-center justify-between gap-2 overflow-visible px-3 py-1.5 sm:gap-3 sm:px-6 sm:py-2 lg:px-8">
          <div className="min-w-0 flex-1">
            <BrandLogo priority size="header" />
          </div>

          <nav className="relative z-50 hidden shrink-0 items-center gap-1 overflow-visible rounded-full border border-white/10 bg-black/25 px-2 py-1.5 text-sm text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] md:flex">
            {leftNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hidden rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-[#d4af37] lg:inline-flex"
              >
                {item.label}
              </Link>
            ))}
            <ServicesNavMenu />
            <CountriesNavMenu countries={menuCountries} />
            {rightNav.slice(0, 2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hidden rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-[#d4af37] lg:inline-flex"
              >
                {item.label}
              </Link>
            ))}
            <NewsNavMenu articles={blogPosts} />
            {rightNav.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hidden rounded-full px-3 py-1.5 transition hover:bg-white/8 hover:text-[#d4af37] lg:inline-flex"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/eligibility"
            className="shrink-0 rounded-full border border-[#d4af37]/60 bg-[#d4af37] px-2.5 py-1.5 text-[11px] font-semibold leading-none text-[#073646] shadow-[0_8px_24px_rgba(212,175,55,0.22)] transition hover:bg-white sm:px-4 sm:py-2 sm:text-sm sm:leading-normal"
          >
            <span className="sm:hidden">Consult</span>
            <span className="hidden sm:inline">Free Consultation</span>
          </Link>
        </div>
      </header>
      <div className="site-header-offset" aria-hidden="true" />
      <MobileBottomNav blogPosts={blogPosts} />
    </>
  );
}

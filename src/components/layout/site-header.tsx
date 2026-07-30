import Link from "next/link";

import { CountriesNavMenu } from "@/components/layout/countries-nav-menu";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { getGlobalContent, getPopularCountries } from "@/lib/content";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/visa-types", label: "Visa Types" },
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
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#073646]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
          <Link href="/" className="group flex items-center gap-2.5 sm:gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/40 bg-white/5 text-sm font-semibold tracking-wide text-[#d4af37] transition group-hover:border-[#d4af37] group-hover:bg-[#d4af37]/10">
              VV
            </span>
            <span className="hidden text-xl font-semibold tracking-tight text-white transition group-hover:text-[#f5dfa1] min-[390px]:inline">
              {globalContent.siteConfig.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
            {navItems.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-[#d4af37]"
              >
                {item.label}
              </Link>
            ))}
            <CountriesNavMenu countries={menuCountries} />
            {navItems.slice(3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-[#d4af37]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/eligibility"
            className="rounded-full border border-[#d4af37]/50 bg-[#087d8c] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#d4af37] hover:text-[#073646] sm:px-4 sm:text-sm"
          >
            <span className="sm:hidden">Check Visa</span>
            <span className="hidden sm:inline">Free Eligibility Check</span>
          </Link>
        </div>
      </header>
      <MobileBottomNav />
    </>
  );
}

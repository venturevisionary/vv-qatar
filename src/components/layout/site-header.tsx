import Link from "next/link";

import { siteConfig } from "@/data/site";
import { CountriesNavMenu } from "@/components/layout/countries-nav-menu";
import { menuCountries } from "@/lib/countries";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/visa-types", label: "Visa Types" },
  { href: "/embassies", label: "Embassies" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#073646]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex flex-col">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-[#d4af37]">
            Venture Visionary
          </span>
          <span className="text-lg font-semibold text-white">{siteConfig.tagline}</span>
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
          className="rounded-full border border-[#d4af37]/50 bg-[#087d8c] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#d4af37] hover:text-[#073646]"
        >
          Free Eligibility Check
        </Link>
      </div>
    </header>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/", label: "Home" },
  { href: "/visa-types", label: "Visa types" },
  { href: "/services", label: "Business services" },
  { href: "/countries", label: "Countries" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-20 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
          404
        </p>
        <h1 className="font-heading mt-3 text-4xl text-[#073646] sm:text-5xl">
          This page is not on vvqatar.com
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The address may have changed. Use one of the main sections below, or contact the Doha office for help.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex rounded-full border border-[#073646]/15 bg-white px-4 py-2 text-sm font-semibold text-[#073646] transition hover:border-[#d4af37]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}

import Link from "next/link";

import { officeLocations, siteConfig, socialLinks } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#073646]/10 bg-[#073646] text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-12 text-sm lg:grid-cols-4 lg:px-8">
        <div className="space-y-3">
          <p className="text-2xl font-semibold text-white">{siteConfig.name}</p>
          <p className="max-w-md text-slate-200">{siteConfig.description}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-3 py-2 text-xs uppercase tracking-[0.2em] text-slate-100 hover:border-[#d4af37] hover:text-[#d4af37]"
                aria-label={link.label}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-semibold text-white">Quick Access</p>
          <div className="flex flex-col gap-2">
            <Link href="/services" className="transition hover:text-[#d4af37]">
              Services
            </Link>
            <Link href="/countries" className="transition hover:text-[#d4af37]">
              Countries
            </Link>
            <Link href="/visa-types" className="transition hover:text-[#d4af37]">
              Visa Types
            </Link>
            <Link href="/blog" className="transition hover:text-[#d4af37]">
              Blog
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-semibold text-white">Contact</p>
          <p>{siteConfig.location}</p>
          <p>{siteConfig.contactEmail}</p>
          <p>{siteConfig.phoneNumber}</p>
          <p>WhatsApp: +{siteConfig.whatsappNumber}</p>
          <p className="text-slate-300">{siteConfig.officeHours}</p>
        </div>

        <div className="space-y-3">
          <p className="font-semibold text-white">Office Network</p>
          <div className="space-y-3">
            {officeLocations.map((office) => (
              <div key={office.city} className="rounded-2xl border border-white/10 p-3">
                <p className="font-semibold text-white">
                  {office.city}, {office.country}
                </p>
                <p className="text-slate-200">{office.address}</p>
                <p className="text-slate-300">{office.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

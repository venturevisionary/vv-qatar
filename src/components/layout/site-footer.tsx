import Link from "next/link";

import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-12 text-sm text-slate-300 lg:grid-cols-3 lg:px-8">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-white">{siteConfig.name}</p>
          <p className="max-w-md text-slate-400">{siteConfig.description}</p>
        </div>

        <div className="space-y-3">
          <p className="font-semibold text-white">Quick Access</p>
          <div className="flex flex-col gap-2">
            <Link href="/services" className="transition hover:text-white">
              Services
            </Link>
            <Link href="/countries" className="transition hover:text-white">
              Countries
            </Link>
            <Link href="/blog" className="transition hover:text-white">
              Blog
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-semibold text-white">Contact</p>
          <p>{siteConfig.contactEmail}</p>
          <p>WhatsApp: +{siteConfig.whatsappNumber}</p>
          <p className="text-slate-500">Prepared by NeonCode, July 2026.</p>
        </div>
      </div>
    </footer>
  );
}

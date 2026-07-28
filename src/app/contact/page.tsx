import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { officeLocations, siteConfig, socialLinks } from "@/data/site";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Contact"
        title="Make it easy for clients to reach you from every trust touchpoint."
        description="This page is now shaped for consultation requests, WhatsApp support, social proof, office information, and future API-connected lead capture."
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal className="teal-card rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-[#087d8c]">
              Contact Details
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#073646]">
              Speak with our visa experts
            </h2>
            <div className="mt-6 space-y-4 text-slate-600">
              <p>Email: {siteConfig.contactEmail}</p>
              <p>Phone: {siteConfig.phoneNumber}</p>
              <p>WhatsApp: +{siteConfig.whatsappNumber}</p>
              <p>Office Hours: {siteConfig.officeHours}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#073646]/15 bg-white px-4 py-3 text-xs uppercase tracking-[0.2em] text-[#073646] hover:border-[#d4af37] hover:text-[#d4af37]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="teal-card rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-[#087d8c]">
              Offices
            </p>
            <div className="mt-6 grid gap-4">
              {officeLocations.map((office) => (
                <div key={office.city} className="rounded-3xl bg-[#073646] p-5 text-white">
                  <p className="text-xl font-semibold">
                    {office.city}, {office.country}
                  </p>
                  <p className="mt-2 text-slate-200">{office.address}</p>
                  <p className="mt-1 text-[#f4e1a1]">{office.phone}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/shared/reveal";
import { PageShell } from "@/components/shared/page-shell";
import { SocialLink } from "@/components/shared/social-link";
import { pageHeroes } from "@/data/page-heroes";
import { getGlobalContent, getPageContent } from "@/lib/content";

export default async function ContactPage() {
  const [globalContent, page] = await Promise.all([
    getGlobalContent(),
    getPageContent("contact", {
      eyebrow: "Contact",
      title: "Visit us in Rawdat Al Khail or reach our visa experts anytime.",
      description:
        "Call, WhatsApp, or visit our Doha office for consultation support across study, work, visit, business, and migration pathways.",
      heroImage: pageHeroes.contact.image,
      heroAlt: pageHeroes.contact.alt,
    }),
  ]);
  const { businessHours, officeLocations, siteConfig, socialLinks } =
    globalContent;

  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        heroImage={page.heroImage}
        heroImageAlt={page.heroAlt}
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
              <p>
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="font-semibold text-[#087d8c] hover:text-[#073646]"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href={`tel:${siteConfig.phoneNumber}`}
                  className="font-semibold text-[#087d8c] hover:text-[#073646]"
                >
                  {siteConfig.phoneNumber}
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#087d8c] hover:text-[#073646]"
                >
                  +{siteConfig.whatsappNumber}
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href={siteConfig.website}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#087d8c] hover:text-[#073646]"
                >
                  {siteConfig.websiteLabel}
                </a>
              </p>
              <p>Location: {siteConfig.location}</p>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                Business Hours
              </p>
              <div className="mt-4 space-y-2">
                {businessHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#073646]/8 bg-white/70 px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-[#073646]">{item.day}</span>
                    <span className="text-slate-600">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <SocialLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  handle={link.handle}
                  variant="light"
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="teal-card rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-[#087d8c]">
              Office Location
            </p>
            <div className="mt-6 grid gap-4">
              {officeLocations.map((office) => (
                <div key={office.city} className="rounded-3xl bg-[#073646] p-6 text-white">
                  <p className="text-xl font-semibold">
                    {office.area}, {office.city}
                  </p>
                  <p className="mt-1 text-sm text-[#f4e1a1]">{office.country}</p>
                  <p className="mt-4 leading-7 text-slate-200">{office.address}</p>
                  <p className="mt-3 text-[#f4e1a1]">{office.phone}</p>
                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex rounded-full border border-[#d4af37]/50 px-5 py-2.5 text-sm font-semibold text-[#f5dfa1] transition hover:bg-[#d4af37] hover:text-[#073646]"
                  >
                    Open in Google Maps
                  </a>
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

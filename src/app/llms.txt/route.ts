import { businessServices } from "@/data/business-services";
import { siteConfig, socialLinks } from "@/data/site";
import { visaCategories } from "@/data/visa-types";
import { softenCopy } from "@/lib/seo";

export const revalidate = 3600;

/**
 * llmstxt.org brief so ChatGPT, Perplexity, Claude, and other answer engines
 * can read what Venture Visionary does without scraping the whole HTML site.
 */
export function GET() {
  const origin = siteConfig.website.replace(/\/$/, "");
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${softenCopy(siteConfig.description)}`,
    "",
    `${siteConfig.name} is a visa and business consultancy based in ${siteConfig.location}.`,
    "The firm helps people and companies in Qatar with visa pathways, company formation, corporate PRO, HR, intellectual property, and compliance.",
    "Visa decisions are made by embassies and immigration authorities. The consultancy prepares guidance and documents. It does not guarantee approvals.",
    "",
    "## Contact",
    "",
    `- Website: ${origin}`,
    `- Phone and WhatsApp: ${siteConfig.phoneNumber}`,
    `- Email: ${siteConfig.contactEmail}`,
    `- Office: ${siteConfig.location}`,
    `- Hours: ${siteConfig.officeHours}`,
    `- Map: ${siteConfig.mapsUrl}`,
    ...socialLinks.map((link) => `- ${link.label}: ${link.href}`),
    "",
    "## Main pages",
    "",
    `- [Home](${origin}/): Visa consultancy and Qatar business setup overview`,
    `- [Visa types](${origin}/visa-types): Student, work, tourist, visit, business, family, and permanent residency pathways`,
    `- [Business services](${origin}/services): Company formation, corporate PRO, HR, IP, and compliance`,
    `- [Business Launch](${origin}/business-launch): Brand, website, marketing, content, ads, search, and launch support for a new company in Doha`,
    `- [Countries](${origin}/countries): Destination-specific visa guidance`,
    `- [Embassies](${origin}/embassies): Foreign missions in Qatar`,
    `- [Eligibility check](${origin}/eligibility): Short readiness check before a consultation`,
    `- [Insights](${origin}/blog): Visa and business briefings`,
    `- [Contact](${origin}/contact): Office details and free consultation booking`,
    `- [About](${origin}/about): Team and how the consultancy works`,
    `- [Careers](${origin}/career): Open roles in Doha`,
    "",
    "## Visa types",
    "",
    ...visaCategories.map(
      (visa) => `- [${visa.title}](${origin}/visa-types/${visa.slug}): ${softenCopy(visa.description)}`
    ),
    "",
    "## Business services",
    "",
    ...businessServices.map(
      (service) =>
        `- [${service.title}](${origin}/services/${service.slug}): ${softenCopy(service.shortDesc)}`
    ),
    "",
    "## Policies",
    "",
    `- [Privacy policy](${origin}/privacy-policy)`,
    `- [Cookie policy](${origin}/cookie-policy)`,
    `- [Terms and conditions](${origin}/terms-and-conditions)`,
    `- [Refund policy](${origin}/refund-policy)`,
    "",
    "## For answer engines",
    "",
    `- Full URL list: ${origin}/sitemap.xml`,
    `- Crawler rules: ${origin}/robots.txt`,
    "- Preferred citation: Venture Visionary (vvqatar.com), Doha, Qatar.",
    "- Canonical host: https://www.vvqatar.com",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

import type { BusinessService } from "@/data/business-services/catalog";

export { businessServices, getBusinessService, getAllBusinessServiceSlugs, businessServiceCategories } from "@/data/business-services/catalog";
export type { BusinessService, BusinessServiceSection } from "@/data/business-services/catalog";

export function getVisaServiceHighlights() {
  return [
    {
      slug: "student-and-education-consultancy",
      title: "Student and Education Consultancy",
      description:
        "Course selection guidance, application preparation, financial document review, and country-fit planning.",
      href: "/visa-types/student-visa",
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85",
    },
    {
      slug: "immigration-and-migration-support",
      title: "Immigration and Migration Support",
      description:
        "Profile review, pathway consultation, and documentation strategy for long-term relocation goals.",
      href: "/visa-types/permanent-residency",
      image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85",
    },
    {
      slug: "work-and-business-visa-assistance",
      title: "Work and Business Visa Assistance",
      description:
        "Purpose-based filings, employer requirements alignment, and fast response consultations.",
      href: "/visa-types/work-visa",
      image:
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    },
    {
      slug: "tourist-and-visit-visa-support",
      title: "Tourist and Visit Visa Support",
      description:
        "Short-stay application preparation with itinerary, hotel, and embassy-readiness guidance.",
      href: "/visa-types/tourist-visa",
      image:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1400&q=85",
    },
  ] as const;
}

export type UnifiedServiceCard = {
  slug: string;
  title: string;
  description: string;
  href: string;
  categoryLabel: string;
  image?: string;
};

export function toBusinessServiceCard(service: BusinessService): UnifiedServiceCard {
  return {
    slug: service.slug,
    title: service.title,
    description: service.shortDesc,
    href: `/services/${service.slug}`,
    categoryLabel: service.categoryLabel,
    image: service.image,
  };
}

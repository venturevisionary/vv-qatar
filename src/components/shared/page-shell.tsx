import type { ReactNode } from "react";

import { PageHero } from "@/components/shared/page-hero";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  children?: ReactNode;
};

export function PageShell({
  eyebrow,
  title,
  description,
  heroImage,
  heroImageAlt,
  children,
}: PageShellProps) {
  return (
    <main className="brand-surface flex-1 text-[#073646]">
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        image={heroImage}
        imageAlt={heroImageAlt}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">{children}</section>
    </main>
  );
}

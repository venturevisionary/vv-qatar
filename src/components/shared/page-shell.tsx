import type { ReactNode } from "react";

import { PageHero } from "@/components/shared/page-hero";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  heroImage?: string | null;
  heroImageAlt?: string;
  heroVariant?: "default" | "article";
  children?: ReactNode;
};

export function PageShell({
  eyebrow,
  title,
  description,
  heroImage,
  heroImageAlt,
  heroVariant = "default",
  children,
}: PageShellProps) {
  return (
    <main className="brand-surface min-w-0 flex-1 overflow-x-clip text-[#073646]">
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        image={heroImage}
        imageAlt={heroImageAlt}
        variant={heroVariant}
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8 lg:py-16">{children}</section>
    </main>
  );
}

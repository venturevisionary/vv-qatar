import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { breadcrumbJsonLd, softenCopy } from "@/lib/seo";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  heroImage?: string | null;
  heroImageAlt?: string;
  heroVariant?: "default" | "article";
  path?: string;
  children?: ReactNode;
};

export function PageShell({
  eyebrow,
  title,
  description,
  heroImage,
  heroImageAlt,
  heroVariant = "default",
  path,
  children,
}: PageShellProps) {
  const cleanTitle = softenCopy(title);
  const cleanDescription = softenCopy(description);

  return (
    <main className="brand-surface min-w-0 flex-1 overflow-x-clip text-[#073646]">
      {path ? (
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: cleanTitle, path },
          ])}
        />
      ) : null}
      <PageHero
        eyebrow={eyebrow}
        title={cleanTitle}
        description={cleanDescription}
        image={heroImage}
        imageAlt={heroImageAlt}
        variant={heroVariant}
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8 lg:py-16">{children}</section>
    </main>
  );
}

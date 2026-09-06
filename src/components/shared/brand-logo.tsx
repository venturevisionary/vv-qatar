import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/data/site";

type BrandLogoProps = {
  href?: string;
  size?: "header" | "footer";
  priority?: boolean;
  className?: string;
};

const sizeConfig = {
  header: {
    wrap: "h-[4.75rem] w-[12.25rem] sm:h-[5.25rem] sm:w-[13.75rem]",
    sizes: "(max-width: 640px) 196px, 220px",
  },
  footer: {
    wrap: "h-[5.5rem] w-[14.25rem] sm:h-[6rem] sm:w-[15.5rem]",
    sizes: "(max-width: 640px) 228px, 248px",
  },
} as const;

export function BrandLogo({
  href = "/",
  size = "header",
  priority = false,
  className = "",
}: BrandLogoProps) {
  const config = sizeConfig[size];

  const image = (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.3)] ring-1 ring-[#d4af37]/40 ${config.wrap} ${className}`}
    >
      <Image
        src={siteConfig.brandLogo}
        alt={siteConfig.brandLogoAlt}
        fill
        priority={priority}
        sizes={config.sizes}
        quality={100}
        className="object-contain object-center p-1"
      />
    </span>
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      aria-label={siteConfig.brandLogoAlt}
      className="group inline-flex min-w-0 items-center transition hover:brightness-[1.04]"
    >
      {image}
    </Link>
  );
}

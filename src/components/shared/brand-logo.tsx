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
    wrap: "h-11 w-[7.75rem] rounded-xl shadow-[0_6px_18px_rgba(0,0,0,0.22)] sm:h-[4.5rem] sm:w-[11.5rem] sm:rounded-2xl sm:shadow-[0_12px_32px_rgba(0,0,0,0.3)] md:h-[5rem] md:w-[13rem]",
    sizes: "(max-width: 640px) 124px, (max-width: 768px) 184px, 208px",
    pad: "p-0.5 sm:p-1",
  },
  footer: {
    wrap: "h-14 w-[9.5rem] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.25)] sm:h-[5.5rem] sm:w-[14.25rem] sm:rounded-2xl sm:shadow-[0_12px_32px_rgba(0,0,0,0.3)] md:h-[6rem] md:w-[15.5rem]",
    sizes: "(max-width: 640px) 152px, (max-width: 768px) 228px, 248px",
    pad: "p-1",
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
      className={`relative block shrink-0 overflow-hidden bg-white ring-1 ring-[#d4af37]/40 ${config.wrap} ${className}`}
    >
      <Image
        src={siteConfig.brandLogo}
        alt={siteConfig.brandLogoAlt}
        fill
        priority={priority}
        sizes={config.sizes}
        quality={100}
        className={`object-contain object-center ${config.pad}`}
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

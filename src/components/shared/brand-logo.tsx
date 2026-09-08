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
    wrap: "h-11 w-[8.25rem] sm:h-[4.5rem] sm:w-[12.75rem] md:h-[5rem] md:w-[14.25rem]",
    sizes: "(max-width: 640px) 132px, (max-width: 768px) 204px, 228px",
  },
  footer: {
    wrap: "h-16 w-[11rem] sm:h-[5.5rem] sm:w-[15.25rem] md:h-[6rem] md:w-[16.75rem]",
    sizes: "(max-width: 640px) 176px, (max-width: 768px) 244px, 268px",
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
      className={`relative block shrink-0 ${config.wrap} ${className}`}
      style={{
        filter:
          "drop-shadow(0 10px 18px rgba(0,0,0,0.32)) drop-shadow(0 0 16px rgba(212,175,55,0.2))",
      }}
    >
      <Image
        src={siteConfig.brandLogo}
        alt={siteConfig.brandLogoAlt}
        fill
        priority={priority}
        sizes={config.sizes}
        quality={100}
        unoptimized
        className="bg-transparent object-contain object-left"
      />
    </span>
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      aria-label={siteConfig.brandLogoAlt}
      className="group inline-flex min-w-0 items-center transition hover:brightness-110"
    >
      {image}
    </Link>
  );
}

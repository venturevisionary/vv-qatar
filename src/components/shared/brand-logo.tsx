import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/data/site";

type BrandLogoProps = {
  href?: string;
  size?: "header" | "footer" | "compact";
  priority?: boolean;
  className?: string;
};

const sizeConfig = {
  header: {
    mark: "h-11 w-11 sm:h-12 sm:w-12 md:h-[3.35rem] md:w-[3.35rem]",
    sizes: "64px",
    name: "text-[1.05rem] leading-none sm:text-[1.35rem] md:text-[1.5rem]",
    tag: "mt-1 text-[8px] tracking-[0.16em] sm:text-[9px] sm:tracking-[0.2em] md:text-[10px]",
    gap: "gap-2 sm:gap-2.5",
  },
  footer: {
    mark: "h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]",
    sizes: "72px",
    name: "text-[1.55rem] leading-none sm:text-[1.85rem]",
    tag: "mt-1.5 text-[9px] tracking-[0.2em] sm:text-[11px] sm:tracking-[0.22em]",
    gap: "gap-2.5 sm:gap-3",
  },
  compact: {
    mark: "h-11 w-11",
    sizes: "44px",
    name: "text-[1.05rem] leading-none",
    tag: "mt-1 text-[8px] tracking-[0.16em]",
    gap: "gap-2",
  },
} as const;

export function BrandLogo({
  href = "/",
  size = "header",
  priority = false,
  className = "",
}: BrandLogoProps) {
  const config = sizeConfig[size];

  const lockup = (
    <span className={`inline-flex min-w-0 items-center ${config.gap} ${className}`}>
      <span className={`relative block shrink-0 ${config.mark}`}>
        <Image
          src={siteConfig.brandMark}
          alt=""
          fill
          priority={priority}
          sizes={config.sizes}
          unoptimized
          className="bg-transparent object-contain object-center"
        />
      </span>
      <span className="min-w-0">
        <span
          className={`font-display block whitespace-nowrap ${config.name}`}
        >
          <span className="text-[#f4efe4]">Venture</span>{" "}
          <span className="text-[#4ec9d4]">Visionary</span>
        </span>
        <span
          className={`block font-heading font-medium uppercase text-[#f5dfa1]/90 ${config.tag}`}
        >
          {siteConfig.brandTagline}
        </span>
      </span>
    </span>
  );

  if (!href) return lockup;

  return (
    <Link
      href={href}
      aria-label={siteConfig.brandLogoAlt}
      className="group inline-flex min-w-0 items-center transition hover:brightness-110"
    >
      {lockup}
    </Link>
  );
}

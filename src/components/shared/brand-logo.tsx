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
    mark: "h-9 w-9 sm:h-12 sm:w-12 md:h-[3.35rem] md:w-[3.35rem]",
    sizes: "(max-width: 640px) 40px, 64px",
    name: "text-[0.92rem] leading-none sm:text-[1.35rem] md:text-[1.5rem]",
    tag: "mt-0.5 max-w-full text-[7.5px] leading-tight tracking-[0.06em] sm:mt-1 sm:text-[9px] sm:tracking-[0.18em] md:text-[10px] md:tracking-[0.2em]",
    gap: "gap-1.5 sm:gap-2.5",
  },
  footer: {
    mark: "h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem]",
    sizes: "72px",
    name: "text-[1.35rem] leading-none sm:text-[1.85rem]",
    tag: "mt-1 max-w-full text-[8px] leading-tight tracking-[0.12em] sm:mt-1.5 sm:text-[11px] sm:tracking-[0.22em]",
    gap: "gap-2 sm:gap-3",
  },
  compact: {
    mark: "h-10 w-10",
    sizes: "40px",
    name: "text-[0.95rem] leading-none",
    tag: "mt-0.5 max-w-full text-[7px] leading-tight tracking-[0.1em]",
    gap: "gap-1.5",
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
    <span
      className={`inline-flex min-w-0 max-w-full items-center ${config.gap} ${className}`}
    >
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
      <span className="flex min-w-0 flex-col items-center text-center">
        <span
          className={`font-display block whitespace-nowrap ${config.name}`}
        >
          <span className="text-[#f4efe4]">Venture</span>{" "}
          <span className="text-[#4ec9d4]">Visionary</span>
        </span>
        <span
          className={`block w-full whitespace-nowrap text-center font-heading font-medium uppercase text-[#f5dfa1]/90 ${config.tag}`}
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
      className="group inline-flex min-w-0 max-w-[calc(100%-5.5rem)] items-center transition hover:brightness-110 sm:max-w-none"
    >
      {lockup}
    </Link>
  );
}

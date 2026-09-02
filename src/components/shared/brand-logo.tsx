import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/data/site";

type BrandLogoProps = {
  href?: string;
  size?: "header" | "footer";
  priority?: boolean;
  className?: string;
};

const sizeClasses = {
  header: "h-9 w-auto sm:h-11",
  footer: "h-12 w-auto sm:h-14",
};

export function BrandLogo({
  href = "/",
  size = "header",
  priority = false,
  className = "",
}: BrandLogoProps) {
  const image = (
    <span
      className={`inline-flex shrink-0 items-center rounded-lg border border-white/10 bg-white px-2 py-1 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ${className}`}
    >
      <Image
        src={siteConfig.brandLogo}
        alt={siteConfig.brandLogoAlt}
        width={220}
        height={64}
        priority={priority}
        className={`${sizeClasses[size]} object-contain object-left`}
      />
    </span>
  );

  if (!href) return image;

  return (
    <Link href={href} className="group inline-flex min-w-0 items-center">
      {image}
    </Link>
  );
}

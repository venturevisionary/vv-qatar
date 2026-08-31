import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { isWikimediaImage } from "@/lib/country-images";

type CountryImageCardProps = {
  name: string;
  image: string;
  subtitle: string;
  href: string;
  heightClass?: string;
};

export function CountryImageCard({
  name,
  image,
  subtitle,
  href,
  heightClass = "h-72",
}: CountryImageCardProps) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-[1.25rem] border border-white/60 shadow-lg shadow-[#073646]/10 sm:rounded-[2rem]"
    >
      <div className={`relative ${heightClass}`}>
        <Image
          src={image}
          alt={`${name} - ${subtitle}`}
          fill
          unoptimized={isWikimediaImage(image)}
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:gap-4 sm:p-5">
          <div className="min-w-0">
            <p className="text-base font-semibold leading-tight sm:text-3xl">{name}</p>
            <p className="mt-1 truncate text-xs text-slate-200 sm:text-sm">{subtitle}</p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur transition group-hover:bg-[#d4af37] group-hover:text-[#073646] sm:h-11 sm:w-11">
            <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

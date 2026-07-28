import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
      className="group relative overflow-hidden rounded-[2rem] border border-white/60 shadow-lg shadow-[#073646]/10"
    >
      <div className={`relative ${heightClass}`}>
        <Image
          src={image}
          alt={`${name} - ${subtitle}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
          <div>
            <p className="text-2xl font-semibold leading-tight sm:text-3xl">{name}</p>
            <p className="mt-1 text-sm text-slate-200">{subtitle}</p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur transition group-hover:bg-[#d4af37] group-hover:text-[#073646]">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

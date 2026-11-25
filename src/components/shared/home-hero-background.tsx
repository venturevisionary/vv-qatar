"use client";

import Image from "next/image";

type HomeHeroBackgroundProps = {
  image: string;
  alt: string;
};

export function HomeHeroBackground({ image, alt }: HomeHeroBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        quality={68}
        sizes="100vw"
        className="object-cover object-[center_62%]"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,27,36,0.72)_0%,rgba(7,54,70,0.4)_42%,rgba(3,27,36,0.18)_72%,rgba(3,27,36,0.4)_100%)] sm:bg-[linear-gradient(90deg,rgba(3,27,36,0.92)_0%,rgba(7,54,70,0.55)_42%,rgba(3,27,36,0.22)_72%,rgba(3,27,36,0.55)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,27,36,0.4)_0%,rgba(3,27,36,0.08)_48%,rgba(3,27,36,0.55)_100%)] sm:bg-[linear-gradient(180deg,rgba(3,27,36,0.55)_0%,rgba(3,27,36,0.12)_42%,rgba(3,27,36,0.72)_100%)]" />
      <div className="absolute inset-y-0 left-0 hidden w-[min(28vw,220px)] bg-gradient-to-r from-[#031b24] via-[#031b24]/55 to-transparent sm:block" />
      <div className="absolute inset-y-0 right-0 hidden w-[min(22vw,160px)] bg-gradient-to-l from-[#031b24]/75 to-transparent sm:block" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_34%,rgba(212,175,55,0.14),transparent_28%)]" />
    </div>
  );
}

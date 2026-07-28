import { isSocialPlatform, SocialIcon } from "@/components/shared/social-icon";

type SocialLinkProps = {
  label: string;
  href: string;
  handle?: string;
  variant?: "dark" | "light";
};

export function SocialLink({ label, href, handle, variant = "dark" }: SocialLinkProps) {
  const platform = isSocialPlatform(label) ? label : null;

  const buttonClass =
    variant === "dark"
      ? "flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#d4af37] hover:bg-white/10 hover:text-[#d4af37]"
      : "flex h-11 w-11 items-center justify-center rounded-full border border-[#073646]/15 bg-white text-[#073646] transition hover:border-[#d4af37] hover:text-[#d4af37]";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={buttonClass}
      aria-label={`${label}${handle ? `: ${handle}` : ""}`}
      title={handle ?? label}
    >
      {platform ? (
        <SocialIcon platform={platform} size={20} />
      ) : (
        <span className="text-xs font-semibold">{label.slice(0, 2)}</span>
      )}
    </a>
  );
}

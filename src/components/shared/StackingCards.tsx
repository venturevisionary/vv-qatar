"use client";

import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SafeImage } from "@/components/shared/safe-image";
import { serviceImageForIndex } from "@/lib/media";

/**
 * Card payload for StackingCards.
 * Keep this shape stable so CMS / API data can map into it later.
 */
export interface CardData {
  title: string;
  description: string;
  /** Display number / step index (e.g. "01", 1, "Step 3") */
  number: string | number;
  image: string;
}

export interface StackingCardsProps {
  cards: CardData[];
  /** Optional section eyebrow shown above the stack */
  eyebrow?: string;
  /** Optional section title */
  title?: string;
  className?: string;
}

const MOBILE_BREAKPOINT = 768;
const STICKY_TOP = "6.5rem";

/**
 * Scroll-stacked service cards (visaguy.qa-style).
 *
 * Desktop: CSS sticky stack + GSAP scrub (scale / fade / lift) as the next
 * card covers the previous one.
 *
 * Mobile: entrance fade/slide — no sticky pin (smoother touch scroll).
 */
export function StackingCards({
  cards,
  eyebrow = "Our Services",
  title = "Premium support that stacks as you scroll",
  className = "",
}: StackingCardsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const header = headerRef.current;
    const cardElements = cardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );

    if (!section || cardElements.length === 0) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT - 1}px)`
    ).matches;

    const ctx = gsap.context(() => {
      if (header && !reduceMotion) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: header,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (reduceMotion) {
        return;
      }

      if (isMobile) {
        cardElements.forEach((card, index) => {
          const media = card.querySelector("[data-stack-media]");
          const copy = card.querySelector("[data-stack-copy]");

          gsap.fromTo(
            card,
            { opacity: 0, y: 72, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );

          if (media) {
            gsap.fromTo(
              media,
              { scale: 1.08, opacity: 0.65 },
              {
                scale: 1,
                opacity: 1,
                duration: 1.1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  toggleActions: "play none none none",
                },
              }
            );
          }

          if (copy) {
            gsap.fromTo(
              copy.children,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                stagger: 0.08,
                delay: 0.12 + index * 0.02,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  toggleActions: "play none none none",
                },
              }
            );
          }
        });
        return;
      }

      // Desktop sticky stack polish
      cardElements.forEach((card, index) => {
        const isLast = index === cardElements.length - 1;
        const media = card.querySelector("[data-stack-media]");
        const copy = card.querySelector("[data-stack-copy]");

        gsap.fromTo(
          card,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );

        if (copy) {
          gsap.fromTo(
            copy.children,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.09,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.12 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }

        if (isLast) return;

        // As the next card covers this one, shrink + dim for depth
        ScrollTrigger.create({
          trigger: cardElements[index + 1],
          start: "top 85%",
          end: "top 25%",
          scrub: 0.75,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(card, {
              scale: 1 - p * 0.08,
              y: p * -28,
              opacity: 1 - p * 0.45,
              filter: `brightness(${1 - p * 0.18})`,
            });
          },
        });
      });
    }, section);

    // Sticky needs accurate layout after images/fonts settle
    const refresh = () => ScrollTrigger.refresh();
    const refreshTimer = window.setTimeout(refresh, 350);
    window.addEventListener("load", refresh);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [cards]);

  return (
    <section
      ref={sectionRef}
      className={`relative bg-transparent ${className}`}
      aria-label={title}
    >
      <div
        ref={headerRef}
        className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-16 lg:px-8 lg:pt-20"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#087d8c] sm:text-sm sm:tracking-[0.3em]">
          {eyebrow}
        </p>
        <h2 className="font-heading mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-[#073646] sm:mt-4 sm:text-4xl md:text-5xl">
          {title}
        </h2>
        <p className="mt-3 hidden max-w-xl text-sm text-slate-500 sm:block sm:text-base">
          Keep scrolling — each service card stacks over the last.
        </p>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        {cards.map((card, index) => (
          <article
            key={`${card.title}-${index}`}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="stacking-card relative mb-8 min-h-[420px] overflow-hidden rounded-[1.5rem] border border-[#073646]/10 bg-white shadow-[0_28px_80px_rgba(7,54,70,0.13)] sm:mb-10 sm:min-h-[520px] sm:rounded-[2rem] md:mb-14 md:min-h-[min(72vh,640px)] md:sticky"
            style={
              {
                willChange: "transform, opacity, filter",
                zIndex: index + 1,
                top: STICKY_TOP,
              } as CSSProperties
            }
          >
            <div className="grid h-full min-h-[inherit] md:grid-cols-[0.95fr_1.05fr]">
              <div className="relative isolate min-h-[220px] overflow-hidden bg-[linear-gradient(135deg,#d7e6ea_0%,#edf4f6_55%,#f7f1df_100%)] sm:min-h-[280px] md:min-h-full">
                <div data-stack-media className="absolute inset-0">
                  <SafeImage
                    src={serviceImageForIndex(index, card.image)}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority={index < 2}
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073646]/55 via-[#073646]/10 to-transparent md:bg-gradient-to-r md:from-[#073646]/45 md:via-transparent md:to-transparent" />
              </div>

              <div
                data-stack-copy
                className="flex flex-col justify-center gap-5 p-6 sm:gap-8 sm:p-10 md:p-14 lg:p-16"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073646] text-base font-semibold text-white shadow-[0_10px_28px_rgba(7,54,70,0.25)] sm:h-14 sm:w-14 sm:text-lg">
                  {typeof card.number === "number"
                    ? String(card.number).padStart(2, "0")
                    : card.number}
                </span>
                <h3 className="font-heading text-2xl font-semibold leading-tight text-[#073646] sm:text-3xl md:text-4xl">
                  {card.title}
                </h3>
                <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8 md:text-lg">
                  {card.description}
                </p>
                <div className="flex items-center gap-4 pt-2">
                  <span className="h-px w-12 bg-[#d4af37]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                    Tailored visa support
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Example card set — drop into any page as demo / production content. */
export const stackingServiceCardsExample: CardData[] = [
  {
    number: "01",
    title: "Priority Appointments",
    description:
      "Skip the wait and secure priority embassy and visa appointment slots with guided scheduling support.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
  },
  {
    number: "02",
    title: "Interview Guidance",
    description:
      "Practice real interview scenarios, prepare strong answers, and walk into your appointment with confidence.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    number: "03",
    title: "Document Checklist",
    description:
      "Receive a country-specific checklist so every form, photo, and supporting file is embassy-ready.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    number: "04",
    title: "Travel Itinerary Support",
    description:
      "Build clear flight, hotel, and day-plan documentation that strengthens short-stay and visit applications.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
  },
  {
    number: "05",
    title: "Cover Letter Drafting",
    description:
      "Get a polished purpose letter tailored to your destination, profile, and visa category.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    number: "06",
    title: "End-to-End Case Handling",
    description:
      "From first consultation to final submission updates — one dedicated team stays with your file.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  },
];

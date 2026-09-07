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

/**
 * Scroll-pinned stacking cards (visaguy.qa-style services section).
 *
 * Desktop (≥768px): each card pins in the viewport; the next card slides up
 * and covers the previous one while the covered card scales down + fades.
 *
 * Mobile (<768px): pinning is disabled — cards use a simple fade/slide-in
 * on scroll to avoid janky sticky behavior on small screens.
 */
export function StackingCards({
  cards,
  eyebrow = "Our Services",
  title = "Premium support that stacks as you scroll",
  className = "",
}: StackingCardsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const cardElements = cardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );

    if (!section || cardElements.length === 0) {
      return;
    }

    const isMobile = window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT - 1}px)`
    ).matches;

    const ctx = gsap.context(() => {
      if (isMobile) {
        // Mobile: reveal each card independently to keep touch scrolling fluid.
        cardElements.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 64, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              delay: Math.min(index * 0.04, 0.16),
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        });
        return;
      }

      // Desktop: each card gets its own scroll chapter before the next one
      // rises over it, creating a deliberate one-at-a-time experience.
      cardElements.forEach((card, index) => {
        const isLast = index === cardElements.length - 1;

        ScrollTrigger.create({
          trigger: card,
          start: "top 104px",
          end: isLast ? "+=35%" : "+=85%",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (isLast) {
              return;
            }

            const progress = self.progress;
            gsap.set(card, {
              scale: 1 - progress * 0.055,
              y: progress * -12,
              opacity: 1 - progress * 0.38,
            });
          },
        });

        if (index > 0) {
          gsap.fromTo(
            card,
            { y: 140, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "power1.out",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 58%",
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    }, section);

    return () => {
      // Kill only triggers created in this context, then hard-clear leftovers
      // from this section to avoid Next.js route-change leaks.
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (
          trigger.trigger instanceof HTMLElement &&
          section.contains(trigger.trigger)
        ) {
          trigger.kill();
        }
      });
    };
  }, [cards]);

  return (
    <section
      ref={sectionRef}
      className={`relative bg-transparent ${className}`}
      aria-label={title}
    >
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-16 lg:px-8 lg:pt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#087d8c] sm:text-sm sm:tracking-[0.3em]">
          {eyebrow}
        </p>
        <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-[#073646] sm:mt-4 sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </div>

      <div className="relative mx-auto max-w-6xl overflow-x-clip px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        {cards.map((card, index) => (
          <article
            key={`${card.title}-${index}`}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="stacking-card relative mb-8 min-h-[460px] overflow-hidden rounded-[1.5rem] border border-[#073646]/10 bg-white shadow-[0_28px_80px_rgba(7,54,70,0.13)] sm:mb-10 sm:min-h-[560px] sm:rounded-[2rem] md:mb-20 md:min-h-[calc(100vh-9rem)]"
            style={
              {
                willChange: "transform, opacity",
                zIndex: index + 1,
              } as CSSProperties
            }
          >
            <div className="grid h-full min-h-[inherit] md:grid-cols-[0.95fr_1.05fr]">
              <div className="relative isolate min-h-[220px] overflow-hidden bg-[linear-gradient(135deg,#d7e6ea_0%,#edf4f6_55%,#f7f1df_100%)] sm:min-h-[280px] md:min-h-full">
                <SafeImage
                  src={serviceImageForIndex(index, card.image)}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority={index < 2}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073646]/55 via-[#073646]/10 to-transparent md:bg-gradient-to-r md:from-[#073646]/45 md:via-transparent md:to-transparent" />
              </div>

              <div className="flex flex-col justify-center gap-5 p-6 sm:gap-8 sm:p-10 md:p-14 lg:p-16">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073646] text-base font-semibold text-white sm:h-14 sm:w-14 sm:text-lg">
                  {typeof card.number === "number"
                    ? String(card.number).padStart(2, "0")
                    : card.number}
                </span>
                <h3 className="text-2xl font-semibold leading-tight text-[#073646] sm:text-3xl md:text-4xl">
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

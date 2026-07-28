"use client";

import Image from "next/image";
import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
        // Mobile: no pin — soft reveal only (transform + opacity).
        cardElements.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                // start: when card enters the lower portion of the viewport
                trigger: card,
                start: "top 85%",
                // scrub: false → time-based tween on enter (feels natural on touch)
                toggleActions: "play none none reverse",
              },
            }
          );
        });
        return;
      }

      // Desktop stacking: pin each card and scrub next card over previous.
      cardElements.forEach((card, index) => {
        const isLast = index === cardElements.length - 1;

        ScrollTrigger.create({
          // trigger: element whose scroll position drives this animation
          trigger: card,
          // start: pin begins when the card's top hits the viewport top
          start: "top top",
          // end: how long the pin lasts — longer = slower stack feel while scrolling
          // Last card gets a shorter pin so the section can release cleanly.
          end: isLast ? "+=40%" : "+=100%",
          // pin: keep this card fixed in the viewport while scrolling through `end`
          pin: true,
          // pinSpacing: leave scroll space equal to pin duration so layout doesn't jump
          pinSpacing: true,
          // scrub: tie animation progress to scrollbar position (true = 1:1 with scroll)
          scrub: true,
          // anticipatePin: reduces pin jump on some browsers when entering pin
          anticipatePin: 1,
          // markers: true, // uncomment while tweaking start/end
          onUpdate: (self) => {
            // Scale + fade the *current* card as the next one begins covering it.
            // Skip the last card — nothing stacks on top of it.
            if (isLast) {
              return;
            }

            const progress = self.progress;
            // Only transform + opacity (GPU-friendly; no layout reflow).
            gsap.set(card, {
              scale: 1 - progress * 0.08,
              opacity: 1 - progress * 0.45,
            });
          },
        });

        // Incoming card slides up into the stack (except the first, already visible).
        if (index > 0) {
          gsap.fromTo(
            card,
            { y: 80, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "top top",
                scrub: true,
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
      className={`relative bg-[#f7fbfc] ${className}`}
      aria-label={title}
    >
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-20 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#087d8c]">
          {eyebrow}
        </p>
        <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-[#073646] sm:text-5xl">
          {title}
        </h2>
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-24 lg:px-8">
        {cards.map((card, index) => (
          <article
            key={`${card.title}-${index}`}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="stacking-card relative mb-8 min-h-[70vh] overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-white shadow-2xl shadow-[#073646]/10 md:mb-0 md:min-h-[75vh]"
            style={
              {
                // Promote to its own layer for smoother pin/scale/opacity work.
                willChange: "transform, opacity",
                zIndex: index + 1,
              } as CSSProperties
            }
          >
            <div className="grid h-full min-h-[inherit] md:grid-cols-[0.95fr_1.05fr]">
              <div className="relative min-h-64 md:min-h-full">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#073646]/50 to-transparent md:bg-gradient-to-r" />
              </div>

              <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073646] text-lg font-semibold text-white">
                  {typeof card.number === "number"
                    ? String(card.number).padStart(2, "0")
                    : card.number}
                </span>
                <h3 className="text-3xl font-semibold leading-tight text-[#073646] md:text-4xl">
                  {card.title}
                </h3>
                <p className="max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  {card.description}
                </p>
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

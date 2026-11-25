"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  Bell,
  CalendarDays,
  FolderOpen,
  Plane,
  Search,
} from "lucide-react";
import gsap from "gsap";

import { aboutProcess } from "@/data/about";

type ProcessStep = (typeof aboutProcess.steps)[number];

type ProcessJourneyProps = {
  steps: ProcessStep[];
  children?: ReactNode;
};

function JourneyPlane({ heading }: { heading: "right" | "down" }) {
  return (
    <span
      className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#073646] shadow-[0_8px_20px_rgba(7,54,70,0.35),0_0_18px_rgba(212,175,55,0.55)] ring-2 ring-[#d4af37]"
      aria-hidden
    >
      <span
        className={`inline-flex select-none text-[1.55rem] leading-none drop-shadow-sm ${
          heading === "down" ? "rotate-90" : "rotate-[20deg]"
        }`}
      >
        ✈️
      </span>
    </span>
  );
}

function StepIcon({ name }: { name: ProcessStep["icon"] }) {
  const className = "h-5 w-5";
  switch (name) {
    case "calendar":
      return <CalendarDays className={className} />;
    case "search":
      return <Search className={className} />;
    case "folder":
      return <FolderOpen className={className} />;
    case "plane":
      return <Plane className={className} />;
    case "bell":
      return <Bell className={className} />;
  }
}

function nodeClass(active: boolean, passed: boolean) {
  if (active) {
    return "border-[#d4af37] bg-[#073646] text-[#f5dfa1] shadow-[0_0_0_6px_rgba(212,175,55,0.18)] scale-110";
  }
  if (passed) {
    return "border-[#087d8c] bg-[#087d8c] text-white";
  }
  return "border-[#d4af37]/70 bg-white text-[#073646]";
}

function iconClass(active: boolean, passed: boolean) {
  if (active) {
    return "bg-[#d4af37] text-[#073646]";
  }
  if (passed) {
    return "bg-[#087d8c] text-white";
  }
  return "bg-[#073646] text-[#f5dfa1]";
}

export function ProcessJourney({ steps, children }: ProcessJourneyProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const desktopRowRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const desktopFillRef = useRef<HTMLDivElement>(null);
  const desktopPlaneRef = useRef<HTMLDivElement>(null);
  const desktopNodesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const desktopCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mobileRowRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileFillRef = useRef<HTMLDivElement>(null);
  const mobilePlaneRef = useRef<HTMLDivElement>(null);
  const mobileNodesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const mobileCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const playedRef = useRef(false);
  // Same on the server and the client. Reading matchMedia here mismatches
  // hydration and can skip the entrance timeline entirely.
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const count = steps.length;
    const last = Math.max(0, count - 1);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let alive = true;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const mount = (horizontal: boolean) => {
        const row = horizontal ? desktopRowRef.current : mobileRowRef.current;
        const track = horizontal
          ? desktopTrackRef.current
          : mobileTrackRef.current;
        const fill = horizontal
          ? desktopFillRef.current
          : mobileFillRef.current;
        const plane = horizontal
          ? desktopPlaneRef.current
          : mobilePlaneRef.current;
        const nodes = (horizontal
          ? desktopNodesRef.current
          : mobileNodesRef.current
        ).slice(0, count).filter((node): node is HTMLSpanElement => node != null);
        const cards = (horizontal
          ? desktopCardsRef.current
          : mobileCardsRef.current
        ).slice(0, count).filter((card): card is HTMLDivElement => card != null);

        if (
          !row ||
          !track ||
          !fill ||
          !plane ||
          nodes.length < 2 ||
          cards.length !== count
        ) {
          return;
        }

        const progressRef = { current: 0 };

        const measure = () => {
          const trackRect = track.getBoundingClientRect();
          if (horizontal ? trackRect.width < 8 : trackRect.height < 8) {
            return null;
          }
          const points = nodes.map((node) => {
            const rect = node.getBoundingClientRect();
            return horizontal
              ? rect.left + rect.width / 2 - trackRect.left
              : rect.top + rect.height / 2 - trackRect.top;
          });
          if (Math.abs(points[points.length - 1] - points[0]) < 8) return null;
          return points;
        };

        const place = (progress: number) => {
          const points = measure();
          if (!points) return;
          const start = points[0];
          const end = points[points.length - 1];
          const pos = start + (end - start) * progress;
          progressRef.current = progress;
          if (horizontal) {
            gsap.set(fill, { x: start, width: Math.max(0, pos - start) });
            gsap.set(plane, {
              x: pos - plane.offsetWidth / 2,
              y: -plane.offsetHeight / 2,
            });
          } else {
            gsap.set(fill, { y: start, height: Math.max(0, pos - start) });
            gsap.set(plane, {
              xPercent: -50,
              x: 0,
              y: pos - plane.offsetHeight / 2,
            });
          }
        };

        const showCards = () => {
          gsap.set(cards, { opacity: 1, clearProps: "opacity,visibility" });
        };

        const showFinal = () => {
          playedRef.current = true;
          showCards();
          place(1);
          if (alive) setActive(last);
        };

        const onResize = () => {
          place(playedRef.current ? 1 : progressRef.current);
        };
        window.addEventListener("resize", onResize);
        let cancelled = false;
        void document.fonts?.ready
          ?.then(() => {
            if (!alive || cancelled) return;
            place(playedRef.current ? 1 : progressRef.current);
          })
          ?.catch(() => {});

        if (reduceMotion || playedRef.current) {
          showFinal();
          return () => {
            cancelled = true;
            window.removeEventListener("resize", onResize);
          };
        }

        gsap.set(cards, { opacity: 0 });
        place(0);
        if (alive) setActive(0);

        const proxy = { p: 0 };
        const tl = gsap.timeline({
          paused: true,
          onComplete: () => {
            playedRef.current = true;
            showCards();
            place(1);
            if (alive) setActive(last);
          },
        });

        cards.forEach((card, index) => {
          const at = index * 0.46;
          tl.call(
            () => {
              if (alive) setActive(index);
            },
            [],
            at,
          );
          tl.to(
            card,
            { opacity: 1, duration: 0.4, ease: "power2.out" },
            at,
          );
          tl.to(
            proxy,
            {
              p: last === 0 ? 1 : index / last,
              duration: index === 0 ? 0.01 : 0.42,
              ease: "power2.inOut",
              onUpdate: () => place(proxy.p),
            },
            at,
          );
        });

        let started = false;
        const play = () => {
          if (started || playedRef.current) return;
          started = true;
          place(0);
          tl.play(0);
        };

        const rect = row.getBoundingClientRect();
        const inView =
          rect.top < window.innerHeight * 0.86 && rect.bottom > 64;
        const alreadyPassed = rect.bottom < 80 && rect.top < 0;

        let observer: IntersectionObserver | null = null;
        if (alreadyPassed) {
          showFinal();
        } else if (inView) {
          play();
        } else {
          observer = new IntersectionObserver(
            (entries) => {
              if (!entries.some((entry) => entry.isIntersecting)) return;
              observer?.disconnect();
              play();
            },
            { threshold: 0, rootMargin: "0px 0px -10% 0px" },
          );
          observer.observe(row);
        }

        const failSafe = window.setTimeout(() => {
          if (playedRef.current || started) return;
          const next = row.getBoundingClientRect();
          if (next.top < window.innerHeight * 0.92 && next.bottom > 48) {
            play();
          }
        }, 900);

        return () => {
          cancelled = true;
          window.clearTimeout(failSafe);
          observer?.disconnect();
          window.removeEventListener("resize", onResize);
          tl.kill();
        };
      };

      mm.add("(min-width: 1024px)", () => mount(true));
      mm.add("(max-width: 1023px)", () => mount(false));
    }, root);

    return () => {
      alive = false;
      ctx.revert();
    };
  }, [steps.length]);

  return (
    <div ref={rootRef} className="mt-2">
      {children}
      {/* Mobile vertical */}
      <div ref={mobileRowRef} className="relative mt-10 lg:hidden">
        <div
          ref={mobileTrackRef}
          className="pointer-events-none absolute bottom-2 left-[21px] top-2 w-0.5 overflow-visible"
        >
          <div
            ref={mobileFillRef}
            className="absolute left-0 top-0 h-0 w-0.5 rounded-full bg-[#d4af37]"
          />
          <div
            ref={mobilePlaneRef}
            className="absolute left-1/2 top-0 z-30"
            aria-hidden
          >
            <JourneyPlane heading="down" />
          </div>
        </div>

        <div className="space-y-6">
          {steps.map((step, index) => {
            const isActive = index === active;
            const passed = index < active;
            return (
              <div
                key={step.number}
                ref={(el) => {
                  mobileCardsRef.current[index] = el;
                }}
                className="relative flex gap-3.5"
              >
                <span
                  ref={(el) => {
                    mobileNodesRef.current[index] = el;
                  }}
                  className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 font-display text-sm shadow-[0_0_0_4px_#edf4f6] transition duration-300 ${nodeClass(isActive, passed)}`}
                >
                  {step.number}
                </span>
                <div className="min-w-0 flex-1 pb-1 pt-0.5">
                  <div
                    className={`mb-1.5 inline-flex items-center gap-2 ${
                      isActive ? "text-[#d4af37]" : "text-[#087d8c]"
                    }`}
                  >
                    <StepIcon name={step.icon} />
                    <h3 className="font-heading text-base text-[#073646]">
                      {step.titleMobile}
                    </h3>
                  </div>
                  <p className="type-copy text-slate-600">{step.descriptionMobile}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop horizontal */}
      <div ref={desktopRowRef} className="relative mt-14 hidden lg:block">
        <div
          ref={desktopTrackRef}
          className="pointer-events-none absolute left-0 right-0 top-7 h-px overflow-visible"
        >
          <div
            ref={desktopFillRef}
            className="absolute left-0 top-0 h-0.5 w-0 rounded-full bg-[#d4af37]"
          />
          <div
            ref={desktopPlaneRef}
            className="absolute left-0 top-0 z-30"
            aria-hidden
          >
            <JourneyPlane heading="right" />
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4">
          {steps.map((step, index) => {
            const isActive = index === active;
            const passed = index < active;
            return (
              <div
                key={step.number}
                ref={(el) => {
                  desktopCardsRef.current[index] = el;
                }}
                className="relative flex min-w-0 flex-col items-center text-center"
              >
                <span
                  ref={(el) => {
                    desktopNodesRef.current[index] = el;
                  }}
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 font-display text-lg transition duration-300 ${nodeClass(isActive, passed)}`}
                >
                  {step.number}
                </span>
                <span
                  className={`mt-4 inline-flex h-10 w-10 items-center justify-center rounded-xl transition duration-300 ${iconClass(isActive, passed)}`}
                >
                  <StepIcon name={step.icon} />
                </span>
                <h3 className="font-heading mt-3 text-base text-[#073646]">
                  {step.title}
                </h3>
                <p className="type-meta mt-2 text-slate-600">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

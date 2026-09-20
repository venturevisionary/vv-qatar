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
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
  const pinRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const desktopFillRef = useRef<HTMLDivElement>(null);
  const desktopPlaneRef = useRef<HTMLDivElement>(null);
  const desktopNodesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileFillRef = useRef<HTMLDivElement>(null);
  const mobilePlaneRef = useRef<HTMLDivElement>(null);
  const mobileNodesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(() => {
    if (typeof window === "undefined") return 0;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? Math.max(0, steps.length - 1)
      : 0;
  });

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const pin = pinRef.current;
    if (!pin) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      return;
    }

    const last = steps.length - 1;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = desktopTrackRef.current;
        const fill = desktopFillRef.current;
        const plane = desktopPlaneRef.current;
        const nodes = desktopNodesRef.current.filter(Boolean) as HTMLSpanElement[];
        if (!track || !fill || !plane || nodes.length < 2) return;

        const apply = (progress: number) => {
          const trackRect = track.getBoundingClientRect();
          const points = nodes.map((node) => {
            const rect = node.getBoundingClientRect();
            return rect.left + rect.width / 2 - trackRect.left;
          });
          const start = points[0];
          const end = points[points.length - 1];
          const x = start + (end - start) * progress;
          const idx = Math.round(progress * last);
          gsap.set(fill, {
            x: start,
            width: Math.max(2, x - start),
            scaleX: 1,
          });
          gsap.set(plane, {
            x: x - plane.offsetWidth / 2,
            y: -plane.offsetHeight / 2,
          });
          setActive((prev) => (prev === idx ? prev : idx));
        };

        apply(0);

        ScrollTrigger.create({
          trigger: pin,
          start: "top 22%",
          end: "+=1600",
          pin: true,
          pinSpacing: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => apply(self.progress),
        });
      });

      mm.add("(max-width: 1023px)", () => {
        const track = mobileTrackRef.current;
        const fill = mobileFillRef.current;
        const plane = mobilePlaneRef.current;
        const nodes = mobileNodesRef.current.filter(Boolean) as HTMLSpanElement[];
        if (!track || !fill || !plane || nodes.length < 2) return;

        const apply = (progress: number) => {
          const trackRect = track.getBoundingClientRect();
          const points = nodes.map((node) => {
            const rect = node.getBoundingClientRect();
            return rect.top + rect.height / 2 - trackRect.top;
          });
          const start = points[0];
          const end = points[points.length - 1];
          const y = start + (end - start) * progress;
          const idx = Math.round(progress * last);
          gsap.set(fill, {
            y: start,
            height: Math.max(2, y - start),
            scaleY: 1,
          });
          gsap.set(plane, {
            left: "50%",
            xPercent: -50,
            x: 0,
            y: y - plane.offsetHeight / 2,
          });
          setActive((prev) => (prev === idx ? prev : idx));
        };

        apply(0);

        ScrollTrigger.create({
          trigger: pin,
          start: "top 18%",
          end: "+=1100",
          pin: true,
          pinSpacing: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => apply(self.progress),
        });
      });
    }, pin);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
      ctx.revert();
    };
  }, [steps.length]);

  return (
    <div ref={pinRef} className="mt-2">
      {children}
      {/* Mobile vertical */}
      <div className="relative mt-10 lg:hidden">
        <div
          ref={mobileTrackRef}
          className="pointer-events-none absolute bottom-2 left-[22px] top-2 z-20 w-0.5 -translate-x-1/2 overflow-visible"
        >
          <div
            ref={mobileFillRef}
            className="absolute left-0 top-0 w-0.5 rounded-full bg-transparent"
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
              <div key={step.number} className="relative flex gap-3.5">
                <span
                  ref={(el) => {
                    mobileNodesRef.current[index] = el;
                  }}
                  className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 font-display text-sm shadow-[0_0_0_4px_#edf4f6] transition duration-300 ${nodeClass(isActive, passed)}`}
                >
                  {step.number}
                </span>
                <div
                  className={`min-w-0 flex-1 pb-1 pt-0.5 transition duration-300 ${
                    isActive ? "opacity-100" : "opacity-70"
                  }`}
                >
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
      <div className="relative mt-14 hidden lg:block">
        <div
          ref={desktopTrackRef}
          className="pointer-events-none absolute left-0 right-0 top-7 h-px overflow-visible"
        >
          <div
            ref={desktopFillRef}
            className="absolute left-0 top-0 h-0.5 w-0 origin-left bg-transparent"
          />
          <div
            ref={desktopPlaneRef}
            className="absolute left-0 top-0 z-20"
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
                className={`relative flex flex-col items-center text-center transition duration-300 ${
                  isActive ? "opacity-100" : "opacity-75"
                }`}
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

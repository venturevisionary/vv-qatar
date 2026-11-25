"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { DigitalMarketingPricing } from "@/components/sections/digital-marketing-pricing";
import type { DigitalMarketingContent } from "@/data/digital-marketing";
import {
  duration,
  easeSoft,
  fadeUp,
  staggerContainer,
  staggerFast,
  viewportOnce,
} from "@/lib/motion";
import { softenCopy } from "@/lib/seo";

function clean(value: string) {
  return softenCopy(value);
}

function pillClass(active: boolean) {
  return [
    "shrink-0 rounded-full border bg-white px-3.5 py-2 text-sm font-semibold whitespace-nowrap",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]",
    active
      ? "border-[#d4af37] text-[#087d8c]"
      : "border-[#073646]/15 text-[#073646] hover:border-[#d4af37]",
  ].join(" ");
}

export function DigitalMarketingView({ content }: { content: DigitalMarketingContent }) {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";
  const navRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState<number | null>(null);
  const [navHeight, setNavHeight] = useState<number | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const links = [
    ...content.categories.map((category) => ({
      id: `category-${category.id}`,
      label: clean(category.title),
    })),
    { id: "pricing", label: "Pricing" },
  ];

  useLayoutEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header-chrome");
    const nav = navRef.current;
    if (!header && !nav) return;

    const measure = () => {
      if (header) {
        const next = header.getBoundingClientRect().height;
        setHeaderHeight((prev) =>
          prev !== null && Math.abs(prev - next) < 0.5 ? prev : next,
        );
      }
      if (nav) {
        const next = nav.getBoundingClientRect().height;
        setNavHeight((prev) =>
          prev !== null && Math.abs(prev - next) < 0.5 ? prev : next,
        );
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (header) observer.observe(header);
    if (nav) observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (headerHeight === null || navHeight === null) return;
    const ids = [
      ...content.categories.map((category) => `category-${category.id}`),
      "pricing",
    ];
    const marker = headerHeight + navHeight + 1;
    let frame = 0;

    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const id of ids) {
        const section = document.getElementById(id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= marker) current = id;
      }
      setActiveId(current);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("hashchange", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [content.categories, headerHeight, navHeight]);

  useEffect(() => {
    if (!activeId || !scrollerRef.current) return;
    const scroller = scrollerRef.current;
    const pill = scroller.querySelector<HTMLElement>(`a[href="#${activeId}"]`);
    if (!pill) return;
    const pad = 12;
    const scrollerRect = scroller.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();
    if (
      pillRect.left >= scrollerRect.left + pad &&
      pillRect.right <= scrollerRect.right - pad
    ) {
      return;
    }
    const delta =
      pillRect.left < scrollerRect.left + pad
        ? pillRect.left - scrollerRect.left - pad
        : pillRect.right - scrollerRect.right + pad;
    scroller.scrollTo({
      left: scroller.scrollLeft + delta,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [activeId, reduce]);

  return (
    <main
      className="brand-surface min-w-0 flex-1 overflow-x-clip text-[#073646]"
      style={
        {
          "--launch-stick-top":
            headerHeight === null ? "var(--site-header-height)" : `${headerHeight}px`,
          "--launch-scroll-offset":
            headerHeight === null || navHeight === null
              ? "calc(var(--site-header-height) + 4.5rem)"
              : `${headerHeight + navHeight}px`,
        } as React.CSSProperties
      }
    >
      <section className="hero-grid relative -mt-[var(--site-header-height)] overflow-x-clip pt-[calc(var(--site-header-height)+2.5rem)] text-white">
        <motion.div
          className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20"
          initial={initial}
          animate="show"
          variants={reduce ? undefined : staggerContainer}
        >
          <motion.div variants={reduce ? undefined : fadeUp} className="h-px w-12 bg-[#d4af37]" />
          <motion.h1
            variants={reduce ? undefined : fadeUp}
            className="mt-6 max-w-4xl break-words font-heading text-[2rem] leading-[1.15] sm:text-6xl lg:text-7xl"
          >
            {clean(content.heroTitle)}
          </motion.h1>
          <motion.p
            variants={reduce ? undefined : fadeUp}
            className="type-copy mt-5 max-w-2xl text-slate-100 sm:!text-lg"
          >
            {clean(content.heroIntro)}
          </motion.p>
          <motion.ol
            variants={reduce ? undefined : staggerFast}
            className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-5"
          >
            {content.steps.map((step, index) => (
              <motion.li key={step.id} variants={reduce ? undefined : fadeUp} className="min-w-0">
                <a href={`#step-${step.id}`} className="block min-w-0">
                  <span className="font-heading text-xl text-[#f5dfa1]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block break-words text-sm leading-5 text-white">
                    {clean(step.title)}
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ol>
        </motion.div>
        <div
          aria-hidden
          className="h-px bg-[linear-gradient(90deg,transparent,#d4af37,transparent)]"
        />
      </section>

      <section id="launch-story" className="overflow-x-clip">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-16 lg:px-8 lg:py-16">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <motion.div
              initial={initial}
              whileInView="show"
              viewport={viewportOnce}
              variants={reduce ? undefined : fadeUp}
            >
              <h2 className="break-words font-heading text-4xl text-[#073646] sm:text-5xl">
                {clean(content.storyTitle)}
              </h2>
              <p className="type-copy mt-4 text-[#073646]/80">{clean(content.storyLead)}</p>
            </motion.div>
          </div>
          <motion.ol
            className="min-w-0"
            initial={initial}
            whileInView="show"
            viewport={viewportOnce}
            variants={reduce ? undefined : staggerContainer}
          >
            {content.steps.map((step, index) => {
              const last = index === content.steps.length - 1;
              return (
                <motion.li
                  key={step.id}
                  id={`step-${step.id}`}
                  variants={reduce ? undefined : fadeUp}
                  className="grid scroll-mt-28 grid-cols-[2.75rem_minmax(0,1fr)] gap-4"
                >
                  <div className="flex flex-col items-center">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#073646] font-heading text-xl text-[#f5dfa1]">
                      {index + 1}
                    </span>
                    {last ? null : <span className="mt-2 w-px flex-1 bg-[#d4af37]/70" />}
                  </div>
                  <div className={`min-w-0 ${last ? "pb-0" : "pb-10"}`}>
                    <h3 className="break-words font-heading text-3xl text-[#073646] sm:text-4xl">
                      {clean(step.title)}
                    </h3>
                    <p className="type-copy mt-2 max-w-xl text-[#073646]/85">{clean(step.text)}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </section>

      <nav
        ref={navRef}
        aria-label="Launch categories"
        className="sticky top-[var(--launch-stick-top)] z-40 border-y border-[#073646]/10 bg-[#edf4f6]"
      >
        <div
          ref={scrollerRef}
          className="mx-auto flex max-w-7xl min-w-0 gap-2 overflow-x-auto overscroll-x-contain px-4 py-3 sm:px-6 lg:px-8 [scrollbar-color:rgba(7,54,70,0.28)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#073646]/25 [&::-webkit-scrollbar-track]:bg-transparent"
        >
          {links.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active ? "true" : undefined}
                className={pillClass(active)}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </nav>

      {content.categories.map((category, index) => (
        <section
          key={category.id}
          id={`category-${category.id}`}
          className={`scroll-mt-[var(--launch-scroll-offset)] overflow-x-clip ${index % 2 === 0 ? "bg-white" : "bg-transparent"}`}
        >
          <motion.div
            className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-16"
            initial={initial}
            whileInView="show"
            viewport={viewportOnce}
            variants={reduce ? undefined : staggerContainer}
          >
            <div className="min-w-0 lg:sticky lg:top-[calc(var(--launch-scroll-offset)+1rem)] lg:self-start">
              <motion.div variants={reduce ? undefined : fadeUp}>
                <p className="font-heading text-4xl text-[#087d8c]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 break-words font-heading text-4xl text-[#073646] sm:text-5xl">
                  {clean(category.title)}
                </h2>
                <p className="type-copy mt-3 text-[#073646]/80">{clean(category.description)}</p>
              </motion.div>
            </div>
            <motion.div
              variants={reduce ? undefined : staggerFast}
              className="grid min-w-0 gap-4 sm:grid-cols-2"
            >
              {category.cards.map((card) => (
                <motion.article
                  key={card.id}
                  variants={reduce ? undefined : fadeUp}
                  transition={{ duration: duration.base, ease: easeSoft }}
                  className="min-w-0 rounded-[2rem] border border-[#073646]/10 bg-white p-5 shadow-[0_12px_30px_rgba(7,54,70,0.06)] sm:p-6"
                >
                  <h3 className="break-words font-heading text-2xl text-[#073646] sm:text-3xl">
                    {clean(card.title)}
                  </h3>
                  <p className="type-copy mt-2 break-words text-[#073646]/80">{clean(card.summary)}</p>
                  <p className="mt-5 text-sm font-semibold text-[#073646]">What is included</p>
                  <ul className="mt-2 space-y-2">
                    {card.included.map((item, itemIndex) => (
                      <li
                        key={`${card.id}-${itemIndex}`}
                        className="flex min-w-0 gap-2.5 text-sm leading-6"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                        <span className="min-w-0 break-words">{clean(item)}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </section>
      ))}

      <DigitalMarketingPricing
        title={content.pricingTitle}
        lead={content.pricingLead}
        tiers={content.tiers}
      />
    </main>
  );
}

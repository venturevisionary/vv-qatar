"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  Globe2,
  Newspaper,
  Sparkles,
} from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { blogCategories, type BlogArticle } from "@/data/blog";

type BlogMagazineProps = {
  articles: BlogArticle[];
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function BlogMagazine({ articles }: BlogMagazineProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof blogCategories)[number]>("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return articles;
    return articles.filter((article) => article.category === activeCategory);
  }, [activeCategory, articles]);

  const featured = filtered[0] ?? articles[0];
  const remaining = filtered.slice(1);

  if (!featured) return null;

  return (
    <div className="space-y-16">
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {blogCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#073646] text-white"
                    : "border border-[#073646]/12 bg-white text-[#073646] hover:border-[#087d8c]/40 hover:text-[#087d8c]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal>
        <Link
          href={`/blog/${featured.slug}`}
          id={featured.slug}
          className="grid overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-[#041f29] text-white transition hover:border-[#d4af37]/40 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="relative min-h-[320px] lg:min-h-[520px]">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041f29] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#041f29]/40" />
          </div>

          <div className="flex flex-col justify-center space-y-5 p-7 sm:p-10">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d4af37]/35 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#f5dfa1]">
              <Sparkles className="h-3.5 w-3.5" />
              Featured briefing
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              <span>{featured.category}</span>
              <span className="inline-flex items-center gap-1.5 text-[#f5dfa1]">
                <Globe2 className="h-3.5 w-3.5" />
                {featured.region}
              </span>
            </div>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              {featured.title}
            </h2>
            <p className="text-base leading-7 text-slate-300">{featured.excerpt}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <span>{formatDate(featured.publishedAt)}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" />
                {featured.readTime}
              </span>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#073646]">
              Read full briefing
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      </Reveal>

      <div>
        <Reveal>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#087d8c]">
                Editorial Desk
              </p>
              <h3 className="mt-2 text-3xl font-semibold text-[#073646]">
                Latest international updates
              </h3>
            </div>
            <p className="hidden text-sm text-slate-500 sm:block">
              {remaining.length} stories in view
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {remaining.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.06} className="h-full">
              <Link
                href={`/blog/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#073646]/10 bg-white shadow-[0_18px_50px_rgba(7,54,70,0.06)] transition hover:-translate-y-1 hover:border-[#087d8c]/30 hover:shadow-[0_24px_60px_rgba(7,54,70,0.12)]"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-[#073646]/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f5dfa1] backdrop-blur">
                    {article.category}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                    <span className="inline-flex items-center gap-1.5">
                      <Globe2 className="h-3.5 w-3.5" />
                      {article.region}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-500 normal-case tracking-normal">
                      <Clock3 className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug text-[#073646] group-hover:text-[#087d8c]">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#073646]/8 pt-4 text-sm">
                    <span className="text-slate-500">
                      {formatDate(article.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#087d8c]">
                      Read briefing
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal>
        <div className="overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-gradient-to-br from-[#073646] via-[#0a4d5c] to-[#087d8c] p-8 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-[#f5dfa1]">
                <Newspaper className="h-4 w-4" />
                Weekly visa desk
              </p>
              <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Stay ahead of destination updates.
              </h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-200">
                Get curated immigration notes, document tips, and destination
                briefings from our Qatar consultancy team.
              </p>
            </div>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="sr-only" htmlFor="blog-newsletter-email">
                Email address
              </label>
              <input
                id="blog-newsletter-email"
                type="email"
                required
                placeholder="Your email address"
                className="w-full rounded-full border border-white/15 bg-white/10 px-5 py-3.5 text-sm text-white outline-none placeholder:text-slate-300 focus:border-[#d4af37]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#d4af37] px-6 py-3.5 text-sm font-semibold text-[#073646] hover:bg-white"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

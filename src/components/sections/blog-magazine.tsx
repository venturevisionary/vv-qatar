"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Clock3,
  Globe2,
  Newspaper,
  Sparkles,
} from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { NewsletterSubscribeForm } from "@/components/shared/newsletter-subscribe-form";
import type { BlogArticle } from "@/data/blog";
import {
  blogFilterChips,
  blogHrefForCategory,
  filterArticlesByPillar,
  paramToBlogFilter,
  type BlogFilterId,
} from "@/lib/blog-categories";

type BlogMagazineProps = {
  articles: BlogArticle[];
  initialCategory?: string | null;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function BlogMagazine({
  articles,
  initialCategory = null,
}: BlogMagazineProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlFilter = paramToBlogFilter(
    searchParams.get("category") ?? initialCategory
  );

  const [activeFilter, setActiveFilter] = useState<BlogFilterId>(urlFilter);

  useEffect(() => {
    setActiveFilter(urlFilter);
  }, [urlFilter]);

  const filterChips = useMemo(() => blogFilterChips(articles), [articles]);

  function selectFilter(next: BlogFilterId) {
    setActiveFilter(next);
    const href = blogHrefForCategory(next);
    router.replace(href === "/blog" ? pathname : href, { scroll: false });
  }

  const filtered = useMemo(
    () => filterArticlesByPillar(articles, activeFilter),
    [activeFilter, articles]
  );

  const featured = filtered[0] ?? articles[0];
  const remaining = filtered.slice(1);

  if (!articles.length) {
    return (
      <div className="rounded-[2rem] border border-dashed border-[#073646]/15 bg-white px-6 py-16 text-center">
        <Newspaper className="mx-auto h-8 w-8 text-[#087d8c]" />
        <p className="mt-4 text-xl font-semibold text-[#073646]">
          No published stories yet
        </p>
        <p className="mt-2 text-sm text-slate-600">
          New briefings will appear here once they are published from the admin
          dashboard.
        </p>
      </div>
    );
  }

  if (!featured) {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap gap-2">
          {filterChips.map((chip) => {
            const isActive = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => selectFilter(chip.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#073646] text-white"
                    : "border border-[#073646]/12 bg-white text-[#073646] hover:border-[#087d8c]/40 hover:text-[#087d8c]"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
        <div className="rounded-[1.5rem] border border-dashed border-[#073646]/15 bg-white px-6 py-12 text-center">
          <p className="text-lg font-semibold text-[#073646]">
            No stories in this category yet
          </p>
          <button
            type="button"
            onClick={() => selectFilter("all")}
            className="mt-5 rounded-full bg-[#073646] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Show all news
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {filterChips.map((chip) => {
            const isActive = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => selectFilter(chip.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#073646] text-white"
                    : "border border-[#073646]/12 bg-white text-[#073646] hover:border-[#087d8c]/40 hover:text-[#087d8c]"
                }`}
              >
                {chip.label}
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
                {activeFilter === "all"
                  ? "Latest international updates"
                  : activeFilter === "visa"
                    ? "Visa consultancy briefings"
                    : activeFilter === "business"
                      ? "Business consultancy briefings"
                      : `${filterChips.find((c) => c.id === activeFilter)?.label ?? "Category"} briefings`}
              </h3>
            </div>
            <p className="hidden text-sm text-slate-500 sm:block">
              {filtered.length} stories in view
            </p>
          </div>
        </Reveal>

        {remaining.length ? (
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
        ) : (
          <div className="rounded-[1.5rem] border border-dashed border-[#073646]/15 bg-white px-6 py-12 text-center">
            <p className="text-lg font-semibold text-[#073646]">
              No more stories in this category yet
            </p>
            <button
              type="button"
              onClick={() => selectFilter("all")}
              className="mt-5 rounded-full bg-[#073646] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Show all news
            </button>
          </div>
        )}
      </div>

      <Reveal>
        <div className="overflow-hidden rounded-[2rem] border border-[#073646]/10 bg-gradient-to-br from-[#073646] via-[#0a4d5c] to-[#087d8c] p-8 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-[#f5dfa1]">
                <Newspaper className="h-4 w-4" />
                Weekly desk
              </p>
              <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Stay ahead of visa and business updates.
              </h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-200">
                Get curated notes across Visa Consultancy and Business
                Consultancy from our Qatar team.
              </p>
            </div>
            <NewsletterSubscribeForm sourcePage="/blog" variant="blog" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}

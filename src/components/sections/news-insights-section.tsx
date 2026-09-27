"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Globe2, Newspaper, UserRound } from "lucide-react";

import { HoverLift, Reveal } from "@/components/shared/reveal";
import type { BlogArticle } from "@/data/blog";
import { hasBlogCoverImage } from "@/lib/blog-categories";
import { formatBlogPublishedDate } from "@/lib/blog-format";

type NewsInsightsSectionProps = {
  articles: BlogArticle[];
};

export function NewsInsightsSection({ articles }: NewsInsightsSectionProps) {
  const [featured, ...rest] = articles;
  const sideArticles = rest.slice(0, 3);

  if (!featured) return null;

  return (
    <section className="relative overflow-hidden border-y border-[#073646]/10 bg-[#e8f1f4]/70 py-12 sm:py-16 lg:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <Reveal className="max-w-2xl" variant="blur">
            <p className="type-eyebrow inline-flex items-center gap-2 text-[#087d8c]">
              <Newspaper className="h-4 w-4" />
              Insights
            </p>
            <h2 className="font-heading mt-3 text-2xl text-[#073646] sm:text-5xl">
              Visa & business intelligence for modern travelers.
            </h2>
            <p className="type-copy mt-3 text-slate-600 sm:mt-4">
              Briefings from our Visa Blog and Business Blog — written for
              clients moving between Qatar and the world.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <HoverLift lift={4}>
              <Link
                href="/blog"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#073646] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d4af37] hover:text-[#073646] sm:w-auto"
              >
                Explore all insights
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </HoverLift>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-12 lg:grid-cols-[1.35fr_0.9fr] lg:gap-6">
          <Reveal variant="scale">
            <HoverLift lift={6}>
              <Link
                href={`/blog/${featured.slug}`}
                className="group relative block min-h-[320px] overflow-hidden rounded-[1.5rem] bg-[#073646] sm:min-h-[420px] sm:rounded-[2rem]"
              >
                {hasBlogCoverImage(featured.image) ? (
                  <Image
                    src={featured.image!}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[linear-gradient(145deg,#041f29_0%,#073646_45%,#087d8c_100%)]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#031820] via-[#031820]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 space-y-4 p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5dfa1]">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur">
                      {featured.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe2 className="h-3.5 w-3.5" />
                      {featured.region}
                    </span>
                  </div>
                  <h3 className="max-w-2xl font-heading text-2xl leading-tight text-white sm:text-4xl">
                    {featured.title}
                  </h3>
                  <p className="max-w-xl text-sm leading-7 text-slate-200 sm:text-base">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4" />
                      Published {formatBlogPublishedDate(featured.publishedAt)}
                    </span>
                    {featured.publishedBy ? (
                      <span className="inline-flex items-center gap-1.5">
                        <UserRound className="h-4 w-4" />
                        By {featured.publishedBy}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Link>
            </HoverLift>
          </Reveal>

          <div className="grid gap-4">
            {sideArticles.map((article, index) => (
              <Reveal
                key={article.slug}
                delay={0.08 * (index + 1)}
                variant="right"
              >
                <HoverLift lift={5}>
                  <Link
                    href={`/blog/${article.slug}`}
                    className={`group grid gap-4 rounded-[1.75rem] border border-[#073646]/10 bg-white/80 p-3 transition hover:border-[#087d8c]/35 hover:bg-white ${
                      hasBlogCoverImage(article.image)
                        ? "sm:grid-cols-[140px_1fr]"
                        : ""
                    }`}
                  >
                    {hasBlogCoverImage(article.image) ? (
                      <div className="relative h-40 overflow-hidden rounded-[1.35rem] sm:h-full sm:min-h-[120px]">
                        <Image
                          src={article.image!}
                          alt={article.title}
                          fill
                          sizes="160px"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-col justify-center px-2 pb-2 sm:py-2 sm:pr-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                        {article.category}
                      </p>
                      <h3 className="mt-2 font-heading text-xl leading-snug text-[#073646] transition group-hover:text-[#087d8c]">
                        {article.title}
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span>
                          Published {formatBlogPublishedDate(article.publishedAt)}
                        </span>
                        {article.publishedBy ? <span>By {article.publishedBy}</span> : null}
                      </div>
                    </div>
                  </Link>
                </HoverLift>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

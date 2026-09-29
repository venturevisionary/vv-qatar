import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CalendarDays,
  Globe2,
  Link2,
  MessageCircle,
  Newspaper,
  UserRound,
} from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SafeImage } from "@/components/shared/safe-image";
import type { BlogArticle } from "@/data/blog";
import { hasBlogCoverImage } from "@/lib/blog-categories";
import { formatBlogPublishedDate } from "@/lib/blog-format";
import {
  blogLinkAnchorProps,
  isInternalBlogHref,
  type BlogLink,
} from "@/lib/blog-links";
import { articleBodyToHtml } from "@/lib/html-text";

type BlogArticleViewProps = {
  article: BlogArticle;
  related: BlogArticle[];
  whatsappLink: string;
};

const usefulLinkClass =
  "inline-flex items-center gap-2 rounded-full border border-[#073646]/12 bg-[#f7fbfc] px-4 py-2 text-sm font-semibold text-[#073646] transition hover:border-[#d4af37] hover:bg-white";

function UsefulLinkButton({ link }: { link: BlogLink }) {
  const inner = (
    <>
      <Link2 className="h-4 w-4 text-[#087d8c]" />
      {link.label}
      <ArrowUpRight className="h-3.5 w-3.5 text-[#d4af37]" />
    </>
  );

  if (isInternalBlogHref(link.url)) {
    return (
      <Link href={link.url} className={usefulLinkClass}>
        {inner}
      </Link>
    );
  }

  return (
    <a href={link.url} className={usefulLinkClass} {...blogLinkAnchorProps(link.url)}>
      {inner}
    </a>
  );
}

export function BlogArticleView({
  article,
  related,
  whatsappLink,
}: BlogArticleViewProps) {
  const takeaways = article.takeaways ?? [];
  const links = article.links ?? [];

  return (
    <div className="space-y-10">
      <Reveal>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#087d8c] transition hover:text-[#073646]"
        >
          <ArrowLeft className="h-4 w-4" />
          All briefings
        </Link>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.7fr)] lg:items-start">
        <article className="min-w-0 space-y-6">
          <Reveal
            eager
            className="overflow-hidden rounded-[1.75rem] border border-[#073646]/10 bg-white shadow-[0_18px_50px_rgba(7,54,70,0.06)]"
          >
            <div className="space-y-5 p-5 sm:p-8">
              <span className="inline-flex rounded-full bg-[#073646] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5dfa1]">
                {article.category}
              </span>

              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="h-3.5 w-3.5" />
                  {article.region}
                </span>
                <span className="inline-flex items-center gap-1.5 normal-case tracking-normal text-slate-500">
                  <CalendarDays className="h-3.5 w-3.5" />
                  Published {formatBlogPublishedDate(article.publishedAt)}
                </span>
                {article.publishedBy ? (
                  <span className="inline-flex items-center gap-1.5 normal-case tracking-normal text-slate-500">
                    <UserRound className="h-3.5 w-3.5" />
                    By{" "}
                    <span className="font-semibold text-[#073646]">{article.publishedBy}</span>
                  </span>
                ) : null}
              </div>

              <div
                className="blog-prose"
                dangerouslySetInnerHTML={{
                  __html: articleBodyToHtml(article.content),
                }}
              />

              {links.length > 0 ? (
                <div className="border-t border-[#073646]/10 pt-5">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                    <Link2 className="h-3.5 w-3.5" />
                    Useful links
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {links.map((link) => (
                      <UsefulLinkButton key={`${link.label}-${link.url}`} link={link} />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-28">
          {takeaways.length > 0 ? (
            <Reveal delay={0.08} className="rounded-[1.75rem] border border-[#073646]/10 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#087d8c]">
                Key takeaways
              </p>
              <ul className="mt-4 space-y-3">
                {takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#073646]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          <Reveal delay={0.12} className="overflow-hidden rounded-[1.75rem] bg-[#073646] p-6 text-white">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5dfa1]">
              <Newspaper className="h-4 w-4" />
              Talk to an advisor
            </p>
            <h2 className="font-heading mt-3 text-2xl">Need this applied to your file?</h2>
            <p className="mt-3 text-sm leading-6 text-slate-200">
              Our Doha team can review your documents against this briefing and
              map the next steps.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#073646] transition hover:bg-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp consultation
            </a>
            <Link
              href="/eligibility"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#d4af37] hover:text-[#f5dfa1]"
            >
              Check eligibility
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </aside>
      </div>

      {related.length > 0 ? (
        <section>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#087d8c]">
              More briefings
            </p>
            <h2 className="font-heading mt-2 text-3xl text-[#073646]">Continue reading</h2>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <Link
                  href={`/blog/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#073646]/10 bg-white transition hover:-translate-y-1 hover:border-[#087d8c]/30"
                >
                  {hasBlogCoverImage(item.image) ? (
                    <div className="relative h-40 overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="relative flex h-28 items-end bg-[linear-gradient(145deg,#073646,#087d8c)] px-4 pb-3">
                      <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f5dfa1]">
                        {item.category}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087d8c]">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-heading text-lg leading-snug text-[#073646] group-hover:text-[#087d8c]">
                      {item.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#087d8c]">
                      Read briefing
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

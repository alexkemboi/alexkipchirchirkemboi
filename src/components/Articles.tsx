import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { articles } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

/** Anchor id for a note on /articles, so topic links land on the right card. */
const anchor = (title: string) =>
  "note-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * `preview` (home page): one featured note plus the other topics, each linking to /articles.
 * Full (the /articles page): every note.
 */
export default function Articles({ preview = false }: { preview?: boolean }) {
  const featured = articles.find((a) => a.slug) ?? articles[0];
  const others = articles.filter((a) => a !== featured);

  return (
    <section id="articles" aria-labelledby="articles-title" className="bg-white py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          id="articles-title"
          number="06"
          label="Writing"
          title={<>Notes from the work.</>}
          intro="What I write about: servers, microservices, scaling, architecture and idempotency, plus version control, DevOps, delivery pipelines and testing."
        />

        {preview ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-8">
            <Reveal className="group relative flex flex-col gap-5 rounded-[18px] bg-navy p-7 text-white md:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.14em]">
                <span className="rounded-full bg-amber px-3 py-1 text-ink">Featured</span>
                <span className="text-mist">{featured.category}</span>
              </div>
              <h3 className="display text-3xl md:text-[40px]">
                <Link
                  href={featured.slug ? `/articles/${featured.slug}` : `/articles#${anchor(featured.title)}`}
                  className="after:absolute after:inset-0"
                >
                  {featured.title}
                </Link>
              </h3>
              <p className="text-[17px] leading-relaxed text-mist">{featured.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-2 self-start border-b-2 border-amber pb-1 pt-4 text-sm font-bold uppercase tracking-[0.08em]">
                Read note
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-text">More topics</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {others.map((article) => (
                  <li key={article.title}>
                    <Link
                      href={`/articles#${anchor(article.title)}`}
                      className="group flex items-center gap-4 py-3.5 transition-colors hover:text-amber"
                    >
                      <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                        <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-text sm:w-32">
                          {article.category}
                        </span>
                        <span className="min-w-0 font-semibold leading-snug text-navy group-hover:text-navy/70">
                          {article.title}
                        </span>
                      </span>
                      <ArrowRight
                        className="size-4 shrink-0 text-navy/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-amber"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/articles"
                className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-navy px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-amber hover:text-ink"
              >
                Read more notes
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        ) : (
          <ul className="grid gap-px overflow-hidden rounded-[18px] border border-line bg-line md:grid-cols-2">
            {articles.map((article, i) => (
              <Reveal
                as="li"
                key={article.title}
                id={anchor(article.title)}
                delay={(i % 2) * 0.08}
                className={`relative flex flex-col gap-4 bg-white p-7 md:p-10 md:last:odd:col-span-2 ${
                  article.slug ? "group transition-colors duration-200 hover:bg-cream" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-text">
                  <span className="text-navy">{article.category}</span>
                  {article.date && (
                    <>
                      <span className="h-px w-6 bg-navy/30" aria-hidden="true" />
                      <time>{article.date}</time>
                    </>
                  )}
                </div>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-tight tracking-[-0.01em] text-navy">
                  {article.slug ? (
                    // Stretched link: the whole card is clickable
                    <Link href={`/articles/${article.slug}`} className="after:absolute after:inset-0">
                      {article.title}
                    </Link>
                  ) : (
                    article.title
                  )}
                </h3>
                <p className="leading-relaxed text-slate-text">{article.excerpt}</p>
                {article.slug && (
                  <span className="mt-auto inline-flex items-center gap-2 self-start border-b-2 border-amber pb-1 pt-2 text-sm font-bold uppercase tracking-[0.08em] text-navy">
                    Read note
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                )}
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

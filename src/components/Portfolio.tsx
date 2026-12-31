import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { coreSacco, flagship, projects, solutions } from "@/lib/content";
import { getLiveMeta, siteSlug } from "@/lib/live-sites";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import LivePreview from "./ui/LivePreview";
import CaseSlider from "./ui/CaseSlider";

export default async function Portfolio() {
  // Live title/description per site, refreshed on the ISR timer; static copy is the fallback
  const live = await Promise.all(projects.map((p) => getLiveMeta(p.url)));
  // Live copy that names the hosting brand is dropped in favour of the static copy
  const own = (text?: string) => (text && !/ikonex/i.test(text) ? text : undefined);

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="bg-white py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          id="portfolio-title"
          number="04"
          label="Selected work"
          title={<>Things I&apos;ve built.</>}
          intro="Enterprise lending systems for banks in three countries, core SACCO systems, the ERP, CRM, point of sale and BI applications businesses run on, plus live platforms I have built and deployed for clients."
        />

        {/* Enterprise delivery: the flagship lending systems, then each business system */}
        <Reveal>
          <CaseSlider
            label="Enterprise systems"
            labels={[flagship.title, coreSacco.title, ...solutions.map((sol) => sol.name)]}
          >
            <CaseRow
              eyebrow={`Flagship · ${flagship.category}`}
              title={flagship.title}
              description={flagship.description}
              chipsLabel="Core banking integrations"
              chips={flagship.integrations.map((item) =>
                item.logo ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.logo} alt={item.suffix ? item.name.replace(item.suffix, "").trim() : item.name} className="h-3.5 w-auto" />
                    {item.suffix && <span>{item.suffix}</span>}
                  </>
                ) : (
                  item.name
                )
              )}
              clients={flagship.clients.map((c) => ({ name: c.name, meta: c.country, logo: c.logo, tile: c.tile }))}
            />

            <CaseRow
              eyebrow={coreSacco.category}
              title={coreSacco.title}
              description={coreSacco.description}
              chipsLabel="Core SACCO capabilities"
              chips={coreSacco.covers}
              clients={coreSacco.clients.map((c) => ({ name: c.name, meta: c.country, logo: c.logo }))}
            />

            {solutions.map((sol) => (
              <CaseRow
                key={sol.abbr}
                eyebrow={`${sol.abbr} · Business systems`}
                title={sol.name}
                description={sol.summary}
                chipsLabel={`${sol.abbr} capabilities`}
                chips={sol.covers}
                clients={sol.proof.split(" · ").map((name) => ({ name }))}
                platforms={sol.platforms}
              />
            ))}
          </CaseSlider>
        </Reveal>

        {/* Live client platforms */}
        <Reveal className="mt-16 border-t border-line pt-10">
          <p className="eyebrow text-navy">Built &amp; deployed</p>
          <h3 className="display mt-4 text-3xl md:text-4xl">Live client platforms.</h3>
        </Reveal>

        <Reveal className="mt-8">
          <CaseSlider
            label="Live client platforms"
            labels={projects.map((p, i) => own(live[i].title) ?? p.title)}
          >
            {projects.map((project, i) => {
              const meta = live[i];
              const title = own(meta.title) ?? project.title;
              const description = own(meta.description) ?? project.description;

              return (
                <article
                  key={project.url}
                  className="group grid h-full grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[18px] border border-line bg-white lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-cream lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-r">
                    <LivePreview
                      src={meta.online ? `/api/preview/${siteSlug(project.url)}` : undefined}
                      fallback={project.image}
                      alt={`Screenshot of ${title}`}
                      sizes="(min-width: 1024px) 760px, 100vw"
                    />
                  </div>
                  <div className="flex flex-col gap-4 p-5 sm:p-7 md:p-10">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-text">
                      {project.category}
                    </p>
                    <h4 className="display break-words text-[26px] text-navy sm:text-3xl md:text-4xl">{title}</h4>
                    {project.client && project.client.toLowerCase() !== title.toLowerCase() && (
                      <p className="text-sm font-semibold text-navy/80">Live for {project.client}</p>
                    )}
                    <p className="text-[17px] leading-relaxed text-slate-text">{description}</p>
                    <ul className="flex flex-wrap gap-2" aria-label={`${title} features`}>
                      {project.features.map((f) => (
                        <li key={f} className="rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-navy/80">
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-navy px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-amber hover:text-ink"
                    >
                      Visit live site
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </CaseSlider>
        </Reveal>
      </div>
    </section>
  );
}

type CaseClient = { name: string; meta?: string; logo?: string; tile?: string };

/** Dark two-column case row: story and capability chips on the left, who it was delivered for on the right. */
function CaseRow({
  eyebrow,
  title,
  description,
  chips,
  chipsLabel,
  clients,
  platforms,
}: {
  eyebrow: string;
  title: string;
  description: string;
  chips: ReactNode[];
  chipsLabel: string;
  clients: CaseClient[];
  platforms?: { name: string; logo?: string; wordmark?: boolean }[];
}) {
  return (
    <article className="on-dark grid h-full grid-cols-[minmax(0,1fr)] gap-10 rounded-[18px] bg-navy p-5 text-white sm:p-7 md:p-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 lg:p-14">
      <div className="flex flex-col gap-5">
        <p className="eyebrow text-white">{eyebrow}</p>
        <h3 className="display break-words text-[26px] sm:text-3xl md:text-[44px]">{title}</h3>
        <p className="text-[17px] leading-relaxed text-mist">{description}</p>
        <ul className="mt-2 flex flex-wrap gap-2" aria-label={chipsLabel}>
          {chips.map((chip, i) => (
            <li
              key={i}
              className="flex h-9 items-center gap-2 rounded-full bg-white px-3.5 text-xs font-bold tracking-[0.02em] text-navy"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-steel">Delivered for</h4>
        <ul className="mt-4 flex flex-col gap-3">
          {clients.map((c) => (
            <li
              key={c.name}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-2.5 pr-3 transition-colors hover:border-white/25 sm:gap-4 sm:p-3 sm:pr-5"
            >
              {c.logo ? (
                <span
                  className="grid h-12 w-20 shrink-0 place-items-center rounded-xl bg-white px-2 sm:h-14 sm:w-28 sm:px-3 md:w-32"
                  style={c.tile ? { backgroundColor: c.tile } : undefined}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt="" className="max-h-8 w-auto max-w-full object-contain sm:max-h-9" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-raised font-display text-base font-extrabold text-amber sm:size-14 sm:text-lg"
                >
                  {c.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
              )}
              {/* Country sits under the name on phones, at the far right from sm up */}
              <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span className="font-display text-sm font-bold leading-tight sm:text-base md:text-lg">
                  {c.name}
                </span>
                {c.meta && (
                  <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-steel sm:text-xs">
                    {c.meta}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>

        {platforms && (
          <>
            <h4 className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-steel">Platforms</h4>
            <ul className={`mt-4 grid gap-3 ${platforms.length > 2 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
              {platforms.map((p) => (
                <li
                  key={p.name}
                  className="flex h-20 items-center justify-center gap-2.5 rounded-2xl bg-white px-4 font-display text-base font-bold text-navy transition-transform duration-200 motion-safe:hover:-translate-y-0.5"
                >
                  {p.logo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.logo}
                      alt={p.wordmark ? p.name : ""}
                      className={p.wordmark ? "max-h-10 w-auto max-w-full object-contain" : "size-8 shrink-0 object-contain"}
                    />
                  )}
                  {!p.wordmark && <span>{p.name}</span>}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </article>
  );
}

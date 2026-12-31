import Image from "next/image";
import { ArrowDown, Download, Landmark } from "lucide-react";

import portrait from "@/images/hero-portrait.jpg";
import { experience, profile } from "@/lib/content";
import ButtonLink from "./ui/Button";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

const heroStats = [
  { value: "4", label: "Banks, 3 countries" },
  { value: "8", label: "Live platforms" },
  { value: "20", label: "Tea factories, plus 2 hospitals" },
  { value: "15", label: "Engineers led" },
];

export default function Home() {
  const current = experience.find((e) => e.current);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="on-dark relative isolate -mt-[76px] overflow-hidden bg-navy pb-16 pt-[116px] text-white md:pb-20 md:pt-[136px] lg:-mt-[88px] lg:pb-24 lg:pt-[160px]"
    >
      {/* Backdrop: soft glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 size-[560px] rounded-full bg-amber/[0.10] blur-[120px]" />
        <div className="absolute -right-32 bottom-0 size-[520px] rounded-full bg-[#2F6BD8]/20 blur-[120px]" />
      </div>

      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-7 lg:col-span-7">
          <p
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-mist backdrop-blur motion-safe:animate-fade-up"
            style={delay(100)}
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-amber opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-amber" />
            </span>
            {profile.title} · {profile.location}
          </p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(2.4rem,1.2rem+4.6vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] motion-safe:animate-fade-up"
            style={delay(250)}
          >
            Transforming African businesses{" "}
            <span className="bg-gradient-to-r from-amber to-[#FFD27A] bg-clip-text text-transparent">
              through technology.
            </span>
          </h1>

          <p
            className="max-w-[580px] text-[17px] leading-[1.7] text-mist md:text-lg motion-safe:animate-fade-up"
            style={delay(400)}
          >
            I&apos;m <strong className="font-semibold text-white">Alex Kemboi</strong>.
            For 7+ years I&apos;ve built the lending, payments and operations
            systems African banks and businesses run on, turning complex
            requirements into secure, production-ready software.
          </p>

          <div
            className="flex flex-wrap gap-3.5 motion-safe:animate-fade-up"
            style={delay(500)}
          >
            <ButtonLink href="/#portfolio">
              View my work
              <ArrowDown className="size-[18px]" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={profile.cv} variant="outline-light" external>
              Download CV
              <Download className="size-[18px]" aria-hidden="true" />
            </ButtonLink>
          </div>

          <dl
            className="mt-2 grid max-w-[620px] grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4 motion-safe:animate-fade-up"
            style={delay(650)}
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1 bg-navy/90 px-5 py-4">
                <dt className="text-xs leading-snug text-steel">{stat.label}</dt>
                <dd className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <p
            className="text-sm text-steel motion-safe:animate-fade-up"
            style={delay(750)}
          >
            Previously at <span className="text-mist">Fintech Group</span> and{" "}
            <span className="text-mist">KWFT Bank</span> · MSc Software
            Engineering, <span className="text-mist">JKUAT</span>
          </p>
        </div>

        <div
          className="relative mx-auto w-full max-w-[440px] motion-safe:animate-fade-up lg:col-span-5 lg:max-w-none"
          style={delay(400)}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-br from-amber/40 via-amber/5 to-transparent blur-2xl"
          />
          <figure className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-cream ring-1 ring-white/15">
            <Image
              src={portrait}
              alt="Alex Kemboi seated in a charcoal blazer and light blue shirt, hands clasped"
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 520px, (min-width: 480px) 440px, 100vw"
              className="object-cover object-[50%_15%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(10_26_48/0.85)_0%,rgb(10_26_48/0)_45%)]"
            />
            {current && (
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/60 px-4 py-3 backdrop-blur-md md:inset-x-5 md:bottom-5">
                <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-sm leading-snug">
                  <span className="block font-semibold text-white">{current.role}</span>
                  <span className="block text-mist">{current.company}, Nairobi</span>
                </span>
              </figcaption>
            )}
          </figure>

          <div className="absolute -left-4 top-8 hidden max-w-[230px] items-start gap-3 rounded-2xl border border-white/15 bg-navy-raised/80 p-4 shadow-2xl shadow-ink/40 backdrop-blur-md sm:flex lg:-left-10">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-amber text-ink">
              <Landmark className="size-[18px]" aria-hidden="true" />
            </span>
            <span className="text-sm leading-snug">
              <span className="block font-semibold text-white">4 core banking systems</span>
              <span className="block text-xs text-mist">T24 · FLEXCUBE · Intellect · Profits</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

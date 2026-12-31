import Image from "next/image";
import { Quote, Rocket, Unplug, Users } from "lucide-react";

import candid from "@/images/kemboi.jpg";
import { industries } from "@/lib/content";
import Reveal from "./ui/Reveal";

const chapters = [
  {
    tag: "Roots",
    title: "Kisii University · BSc Software Engineering",
    text: "It began in Kenya's Rift Valley, building with C, Java, web technologies and Android. My final-year project was a room reservation app for Eldoret town, and I funded my own education by teaching computer studies during the school holidays.",
  },
  {
    tag: "Growth",
    title: "MTRH · AMPATH · KWFT Bank",
    text: "I moved from individual applications to the systems organisations run on: web interfaces at Moi Teaching and Referral Hospital, OpenMRS applications at AMPATH, and APIs and data pipelines around Temenos T24 at KWFT Bank.",
  },
  {
    tag: "Fintech",
    title: "Fintech Group · Kenya, Malawi, Uganda",
    text: "Loan, leasing and insurance premium systems for financial institutions, integrated with T24, FLEXCUBE, Intellect and Profits. Beyond finance, I've built applications serving 20 tea factories and two hospitals.",
  },
  {
    tag: "Today",
    title: "Softnet Business Systems · JKUAT",
    text: "I lead 15 engineers driving ERP integrations, REST APIs, Power BI reporting and Flutter apps, while pursuing an MSc in Software Engineering at JKUAT. I also deliver live platforms for clients in property, retail, lending and beyond.",
    current: true,
  },
];

const pillars = [
  {
    title: "Leader",
    icon: Users,
    text: "I lead 15 developers at Softnet Business Systems, setting standards for code quality, security, testing and Git discipline.",
  },
  {
    title: "Integrator",
    icon: Unplug,
    text: "Lending and leasing platforms wired into T24, FLEXCUBE, Intellect and Profits. Integration is where I do my best work.",
  },
  {
    title: "Entrepreneur",
    icon: Rocket,
    text: "I started a cyber café in Eldoret on limited resources, and I keep building products of my own.",
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-white py-20 md:py-28">
      <div className="container-site">
        <Reveal className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-cream px-3.5 py-1.5 text-xs font-semibold tracking-[0.08em] text-navy">
              <span className="text-amber">01</span>
              <span className="h-3 w-px bg-navy/20" aria-hidden="true" />
              The story
            </p>
            <h2
              id="about-title"
              className="mt-5 font-display text-[clamp(2rem,1.2rem+2.8vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-navy"
            >
              From Kenya&apos;s Rift Valley to the{" "}
              <span className="text-amber">systems banks run on.</span>
            </h2>
          </div>
          <p className="text-lg leading-[1.65] text-slate-text lg:col-span-5">
            I build the technology that powers businesses, financial
            institutions and essential services, turning complex challenges
            into reliable software with real-world impact.
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-cream shadow-[0_30px_60px_-30px_rgb(10_26_48/0.45)] lg:aspect-[4/5]">
              <Image
                src={candid}
                alt="Alex Kemboi smiling while working on a laptop at a developer session"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover object-[62%_40%]"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-ink/50 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                At work · Nairobi
              </figcaption>
            </figure>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-text">
                Industries
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {industries.map((name) => (
                  <li
                    key={name}
                    className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy transition-colors hover:border-amber"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="flex flex-col lg:col-span-7">
            <Reveal delay={0.05}>
              <p className="text-[17px] leading-[1.75] text-slate-text">
                My work spans lending platforms, core banking integrations and
                enterprise systems across banking, fintech, healthtech, edtech
                and agritech.
              </p>
            </Reveal>

            <ol className="relative mt-8 space-y-4 before:absolute before:bottom-6 before:left-[11px] before:top-6 before:w-px before:bg-line">
              {chapters.map((c, i) => (
                <Reveal as="li" key={c.tag} delay={0.08 + i * 0.06} className="relative pl-10">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 grid size-[23px] place-items-center rounded-full border-2 bg-white ${
                      c.current ? "border-amber" : "border-line"
                    }`}
                  >
                    <span className={`size-2 rounded-full ${c.current ? "bg-amber" : "bg-navy/30"}`} />
                  </span>
                  <div className="rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-[0_12px_30px_-16px_rgb(10_26_48/0.3)] md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber">
                      {c.tag}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-navy">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.7] text-slate-text">{c.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.1} className="mt-8">
              <blockquote className="relative overflow-hidden rounded-[24px] bg-navy p-7 text-white md:p-9">
                <Quote
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 size-28 rotate-180 text-white/[0.06]"
                />
                <p className="relative font-display text-xl font-bold leading-snug md:text-2xl">
                  For me, it&apos;s more than writing code. It&apos;s understanding
                  how organisations work, connecting the systems that need to
                  talk, and leading teams that solve hard problems.
                </p>
                <p className="relative mt-4 leading-relaxed text-mist">
                  I started with a computer, an opportunity and the determination
                  to build something meaningful. Today I help organisations build
                  the systems they depend on to operate, grow and transform.
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-3 md:mt-20 md:gap-5">
          {pillars.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={0.1 + i * 0.08}
              className="group rounded-[24px] bg-cream p-6 transition-colors hover:bg-[#F1EDE3] md:p-7"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-white text-navy shadow-sm transition-colors group-hover:bg-amber group-hover:text-ink">
                <p.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-text">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

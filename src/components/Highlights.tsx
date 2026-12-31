import { facts, stack } from "@/lib/content";

/** Accent ticker of the core stack, followed by a strip of verifiable facts. */
export default function Highlights() {
  const items = [...stack, ...stack];

  return (
    <>
      <div className="group relative overflow-hidden border-y border-line bg-cream py-5 text-ink md:py-6">
        <p className="sr-only">Core stack: {stack.map((s) => s.name).join(", ")}.</p>
        <div
          aria-hidden="true"
          className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <ul className="flex w-max motion-safe:animate-ticker group-hover:[animation-play-state:paused]">
            {items.map((item, i) => (
              <li
                key={`${item.name}-${i}`}
                className="mr-3 flex items-center gap-2.5 whitespace-nowrap md:mr-4 rounded-full border border-line bg-white py-2 pl-2.5 pr-4 text-sm font-semibold tracking-[-0.01em] shadow-[0_1px_2px_rgba(10,26,48,0.06)] transition-colors hover:border-amber md:text-[15px]"
              >
                {item.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/logos/stack/${item.logo}.svg`} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
                ) : (
                  <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-navy text-[10px] font-bold text-white">
                    {item.name.charAt(0)}
                  </span>
                )}
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section aria-label="Impact" className="on-dark bg-ink py-12 text-white lg:py-14">
        <dl className="container-site grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className={`flex flex-col-reverse gap-2 border-l-2 pl-5 last:col-span-2 sm:last:col-span-1 md:pl-6 ${
                fact.highlight ? "border-amber" : "border-white/15"
              }`}
            >
              <dt className="text-xs font-semibold uppercase leading-snug tracking-[0.12em] text-steel">
                {fact.label}
              </dt>
              <dd
                className={`font-display text-[40px] font-black leading-none tracking-[-0.03em] md:text-[52px] ${
                  fact.highlight ? "text-amber" : "text-white"
                }`}
              >
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type CaseSliderProps = {
  children: ReactNode;
  /** Slide names, used for the dot labels. */
  labels: string[];
  label: string;
};

/**
 * Horizontal, scroll-snapping slider: one slide per view, swipe or trackpad to move,
 * plus arrow buttons, dots and arrow keys. Native scrolling keeps it accessible.
 */
export default function CaseSlider({ children, labels, label }: CaseSliderProps) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const slides = Children.toArray(children);

  // Track the slide closest to the left edge as the active one
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const [first, second] = Array.from(el.children) as HTMLElement[];
      const stride = second && first ? second.offsetLeft - first.offsetLeft : el.clientWidth;
      const index = Math.round(el.scrollLeft / stride);
      setActive(Math.min(Math.max(index, 0), slides.length - 1));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [slides.length]);

  const goTo = useCallback((index: number) => {
    const el = track.current;
    if (!el) return;
    const target = el.children[index] as HTMLElement | undefined;
    if (target) el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: "smooth" });
  }, []);

  const step = (dir: 1 | -1) => goTo(Math.min(Math.max(active + dir, 0), slides.length - 1));

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        }
      }}
    >
      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <li
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${labels[i] ?? ""}`}
            className="relative w-full shrink-0 snap-start"
          >
            {slide}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${labels[i] ?? `slide ${i + 1}`}`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-amber" : "w-2 bg-navy/20 hover:bg-navy/40"
              }`}
            />
          ))}
          <span className="ml-3 text-xs font-semibold tabular-nums text-slate-text">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={active === 0}
            aria-label="Previous"
            className="grid size-11 place-items-center rounded-full border border-navy/15 text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={active === slides.length - 1}
            aria-label="Next"
            className="grid size-11 place-items-center rounded-full border border-navy/15 text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";

/*
 * Glossy gradient "app icon" illustrations, one per capability.
 * Each is a 64×64 squircle with its own gradient, a soft top highlight
 * and white glyph shapes, so the six read as one family.
 */

type Art = { from: string; to: string; glyph: ReactNode };

const W = "#fff";

const art: Record<string, Art> = {
  // Browser window with a phone in front: interfaces for web and mobile
  "Frontend Development": {
    from: "#818CF8",
    to: "#A855F7",
    glyph: (
      <>
        <rect x="11" y="15" width="34" height="26" rx="4" fill={W} fillOpacity=".95" />
        <rect x="11" y="15" width="34" height="6" rx="3" fill={W} fillOpacity=".55" />
        <circle cx="15" cy="18" r="1.1" fill="#A855F7" />
        <circle cx="18.5" cy="18" r="1.1" fill="#A855F7" fillOpacity=".6" />
        <rect x="15" y="25" width="14" height="3" rx="1.5" fill="#818CF8" />
        <rect x="15" y="30" width="20" height="2.4" rx="1.2" fill="#C4B5FD" />
        <rect x="15" y="34" width="11" height="2.4" rx="1.2" fill="#C4B5FD" />
        <rect x="38" y="26" width="15" height="24" rx="3.5" fill="#312E81" />
        <rect x="39.6" y="27.6" width="11.8" height="20.8" rx="2.4" fill={W} />
        <rect x="42" y="31" width="7" height="5" rx="1.2" fill="#A855F7" fillOpacity=".8" />
        <rect x="42" y="38.5" width="7" height="1.8" rx=".9" fill="#C4B5FD" />
        <rect x="42" y="41.5" width="4.5" height="1.8" rx=".9" fill="#C4B5FD" />
      </>
    ),
  },
  // Stacked servers with status lights and an API bracket badge
  "Backend Engineering": {
    from: "#14B8A6",
    to: "#16A34A",
    glyph: (
      <>
        {[14, 25, 36].map((y, i) => (
          <g key={y}>
            <rect x="12" y={y} width="32" height="9" rx="2.6" fill={W} fillOpacity={0.95 - i * 0.12} />
            <circle cx="17" cy={y + 4.5} r="1.4" fill="#16A34A" />
            <circle cx="21.5" cy={y + 4.5} r="1.4" fill="#14B8A6" fillOpacity=".5" />
            <rect x="29" y={y + 3.6} width="11" height="1.8" rx=".9" fill="#99F6E4" />
          </g>
        ))}
        <circle cx="46" cy="44" r="9" fill="#064E3B" />
        <path d="M43.4 40.6 40.6 44l2.8 3.4M48.6 40.6l2.8 3.4-2.8 3.4" fill="none" stroke={W} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  // Rising bars with a trend line: data to decisions
  "Data Analysis & Visualisation": {
    from: "#F59E0B",
    to: "#EC4899",
    glyph: (
      <>
        <rect x="13" y="36" width="7" height="14" rx="2" fill={W} fillOpacity=".7" />
        <rect x="23" y="29" width="7" height="21" rx="2" fill={W} fillOpacity=".8" />
        <rect x="33" y="33" width="7" height="17" rx="2" fill={W} fillOpacity=".7" />
        <rect x="43" y="22" width="7" height="28" rx="2" fill={W} fillOpacity=".95" />
        <path d="M14 27 25 19l10 5 13-11" fill="none" stroke={W} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="19" r="2.4" fill={W} />
        <circle cx="35" cy="24" r="2.4" fill={W} />
        <circle cx="48" cy="13" r="3" fill="#FDE68A" stroke={W} strokeWidth="1.4" />
      </>
    ),
  },
  // A hub wired to surrounding systems
  "Systems Integration": {
    from: "#22D3EE",
    to: "#3B82F6",
    glyph: (
      <>
        <g fill="none" stroke={W} strokeOpacity=".75" strokeWidth="2" strokeLinecap="round">
          <path d="M32 32 16 17M32 32l16-15M32 32 16 47M32 32l16 15" />
        </g>
        {[
          [16, 17],
          [48, 17],
          [16, 47],
          [48, 47],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" rx="3" fill={W} fillOpacity=".92" />
        ))}
        <circle cx="32" cy="32" r="9" fill="#1E3A8A" />
        <circle cx="32" cy="32" r="9" fill="none" stroke={W} strokeWidth="2" />
        <circle cx="32" cy="32" r="3.2" fill="#67E8F9" />
      </>
    ),
  },
  // A cloud carrying the build–release loop
  "Cloud & DevOps": {
    from: "#FB923C",
    to: "#E11D48",
    glyph: (
      <>
        <path
          d="M20 44a9 9 0 0 1-1.3-17.9A12 12 0 0 1 42 23.5 8.5 8.5 0 0 1 45 44Z"
          fill={W}
          fillOpacity=".95"
        />
        <path
          d="M25.5 35.5c0-2.2 1.8-4 4-4 3.6 0 5.4 8 9 8 2.2 0 4-1.8 4-4s-1.8-4-4-4c-3.6 0-5.4 8-9 8-2.2 0-4-1.8-4-4Z"
          fill="none"
          stroke="#E11D48"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="47" cy="48" r="5.5" fill="#7F1D1D" />
        <path d="m44.6 48 1.7 1.7 3.2-3.4" fill="none" stroke={W} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  // Sparkles over a chip: the AI layer
  "AI Product Development": {
    from: "#D946EF",
    to: "#6D28D9",
    glyph: (
      <>
        <rect x="14" y="26" width="24" height="24" rx="5" fill={W} fillOpacity=".25" stroke={W} strokeOpacity=".8" strokeWidth="1.6" />
        <g stroke={W} strokeOpacity=".8" strokeWidth="1.6" strokeLinecap="round">
          <path d="M20 26v-3M26 26v-3M32 26v-3M20 50v3M26 50v3M32 50v3M14 32h-3M14 38h-3M14 44h-3" />
        </g>
        <rect x="20" y="32" width="12" height="12" rx="2.5" fill={W} fillOpacity=".9" />
        <path
          d="M44 10c.9 5.4 3.6 8.1 9 9-5.4.9-8.1 3.6-9 9-.9-5.4-3.6-8.1-9-9 5.4-.9 8.1-3.6 9-9Z"
          fill={W}
        />
        <path
          d="M50 31c.5 2.7 1.8 4 4.5 4.5-2.7.5-4 1.8-4.5 4.5-.5-2.7-1.8-4-4.5-4.5 2.7-.5 4-1.8 4.5-4.5Z"
          fill="#F5D0FE"
        />
      </>
    ),
  },
};

export default function SkillArt({ title, className = "" }: { title: string; className?: string }) {
  const a = art[title] ?? art["Systems Integration"];
  const id = title.replace(/[^a-z]/gi, "");

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a.from} />
          <stop offset="1" stopColor={a.to} />
        </linearGradient>
        <linearGradient id={`gloss-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#bg-${id})`} />
      <rect width="64" height="64" rx="16" fill={`url(#gloss-${id})`} />
      <rect x=".5" y=".5" width="63" height="63" rx="15.5" fill="none" stroke="#fff" strokeOpacity=".25" />
      {a.glyph}
    </svg>
  );
}

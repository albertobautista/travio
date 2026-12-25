import type { CSSProperties } from "react";

/**
 * Holiday decorations. Always in the HTML, but only shown in season (the
 * `navidad:` variant, see src/lib/season.ts). Purely decorative: hidden from
 * screen readers and never in the way of a tap. They stay out of the screens
 * used during a trip (Hoy, Itinerario, tickets).
 */

/** A little hat on the logo's corner. The parent must be `relative`. */
export function SantaHat({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 28"
      aria-hidden="true"
      className={`pointer-events-none absolute -top-[34%] -right-[30%] hidden w-[78%] rotate-[18deg] navidad:block ${className}`}
    >
      <path d="M5 20C6 9 13 3 20 4c5 1 7 5 8 11l-3 1c-1-3-2-4-4-5 2 3 3 6 3 9Z" fill="#E5484D" />
      {/* The outline keeps the white trim visible on a white page. */}
      <g fill="#fff" stroke="#C6D2E4" strokeWidth="1">
        <rect x="2" y="18.5" width="24" height="7" rx="3.5" />
        <circle cx="27" cy="17" r="3.5" />
      </g>
    </svg>
  );
}

/** x and size in px/%, time in seconds, rest = where it sits when motion is reduced. */
const FLAKES = [
  { x: 6, size: 5, time: 19, rest: 22, opacity: 0.55 },
  { x: 15, size: 3, time: 25, rest: 64, opacity: 0.4 },
  { x: 24, size: 4, time: 21, rest: 40, opacity: 0.5 },
  { x: 35, size: 3, time: 27, rest: 12, opacity: 0.45 },
  { x: 44, size: 6, time: 18, rest: 78, opacity: 0.35 },
  { x: 53, size: 3, time: 24, rest: 30, opacity: 0.5 },
  { x: 62, size: 5, time: 20, rest: 56, opacity: 0.5 },
  { x: 71, size: 3, time: 26, rest: 8, opacity: 0.45 },
  { x: 79, size: 4, time: 22, rest: 70, opacity: 0.55 },
  { x: 87, size: 6, time: 17, rest: 36, opacity: 0.35 },
  { x: 95, size: 3, time: 23, rest: 50, opacity: 0.5 },
];

/** Slow snow over a blue panel. The parent must be `relative overflow-hidden`. */
export function Snowfall() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden navidad:block">
      {FLAKES.map((f) => (
        // As tall as the panel, so moving it 100% crosses the panel: transform only.
        <span
          key={f.x}
          className="absolute inset-y-0 animate-snow"
          style={
            {
              left: `${f.x}%`,
              opacity: f.opacity,
              transform: `translateY(${f.rest}%)`,
              animationDuration: `${f.time}s`,
              // Negative: already falling, at different heights, on the first paint.
              animationDelay: `${(-f.time * f.rest) / 100}s`,
            } satisfies CSSProperties
          }
        >
          <span className="block rounded-full bg-white" style={{ width: f.size, height: f.size }} />
        </span>
      ))}
    </span>
  );
}

/** A string of small lights, as wide as its container. One per page (the pattern has an id). */
export function HolidayLights({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" height="20" className={`pointer-events-none hidden w-full navidad:block ${className}`}>
      <defs>
        <pattern id="holiday-lights" width="112" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 1Q56 17 112 1" fill="none" className="stroke-muted-foreground/50" strokeWidth="1.25" />
          <ellipse cx="14" cy="8" rx="2.75" ry="3.75" fill="#E5484D" />
          <ellipse cx="42" cy="12.5" rx="2.75" ry="3.75" fill="#F5B83D" />
          <ellipse cx="70" cy="12.5" rx="2.75" ry="3.75" className="fill-success" />
          <ellipse cx="98" cy="8" rx="2.75" ry="3.75" className="fill-chart-1" />
        </pattern>
      </defs>
      <rect width="100%" height="20" fill="url(#holiday-lights)" />
    </svg>
  );
}

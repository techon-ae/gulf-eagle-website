import type { CSSProperties } from "react";

/* top (% of the stage), width (px), seconds to cross, head start (share of the trip). */
const clouds = [
  [6, 240, 110, 0.12],
  [22, 150, 85, 0.3],
  [10, 190, 95, 0.66],
  [34, 120, 75, 0.84],
  [3, 130, 130, 0.48],
];

/* Two flocks, half a trip apart, so birds are nearly always in view. */
const birds = [
  [14, 46, 20, 0.22],
  [17, 36, 20, 0.19],
  [11, 30, 20, 0.17],
  [20, 26, 20, 0.15],
  [28, 40, 24, 0.72],
  [31, 30, 24, 0.69],
  [25, 24, 24, 0.66],
];

const flight = (top: number, width: number, seconds: number, start: number): CSSProperties => ({
  top: `${top}%`,
  width,
  animationDuration: `${seconds}s`,
  animationDelay: `-${seconds * start}s`,
  left: `${start * 100}%`,
});

/* With animation the position comes from the keyframes; without it, from `left`. */
const moving = "absolute motion-safe:!left-0 motion-safe:animate-[cross_linear_infinite]";

/** Clouds drifting by and small flocks of birds flying, behind everything else in the scene. */
export function Sky() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {clouds.map(([top, width, seconds, start]) => (
        <div key={start} className={moving} style={flight(top, width, seconds, start)}>
          <svg viewBox="0 0 200 90" className="w-full fill-neutral-200/70">
            <path d="M34 84a30 30 0 0 1-2-60 30 30 0 0 1 36-6 40 40 0 0 1 72 6 26 26 0 0 1 34 18 22 22 0 0 1-8 42Z" />
          </svg>
        </div>
      ))}
      {birds.map(([top, width, seconds, start], i) => (
        <div key={start} className={moving} style={flight(top, width, seconds, start)}>
          {/* Rises and falls a little as it goes; each wing beats from the body. */}
          <svg viewBox="0 0 60 40" className="w-full overflow-visible fill-ink/65 motion-safe:animate-[bob_2.6s_ease-in-out_infinite_alternate]" style={{ animationDelay: `-${i * 0.37}s` }}>
            {["M30 20Q20 8 2 16q16 0 27 9Z", "M30 20Q40 8 58 16q-16 0-27 9Z"].map((wing) => (
              <path key={wing} d={wing} className="origin-[30px_22px] motion-safe:animate-[flap_0.45s_ease-in-out_infinite_alternate]" style={{ animationDelay: `-${i * 0.13}s` }} />
            ))}
            <ellipse cx="30" cy="22" rx="3" ry="4" />
          </svg>
        </div>
      ))}
    </div>
  );
}

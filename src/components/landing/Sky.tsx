import { useSyncExternalStore, type CSSProperties } from "react";

/* top (% of the stage), width (px), seconds to cross, head start (share of the trip). */
const clouds = [
  [6, 240, 110, 0.12],
  [22, 150, 85, 0.3],
  [10, 190, 95, 0.66],
  [34, 120, 75, 0.84],
  [3, 130, 130, 0.48],
];

/* Two small flocks, half a trip apart, so eagles are nearly always in view. */
const birds = [
  [13, 42, 22, 0.24],
  [18, 32, 22, 0.19],
  [9, 27, 22, 0.16],
  [28, 34, 27, 0.74],
  [32, 25, 27, 0.69],
];

/* One wing in four poses. They share a shape so each can flow into the next. */
const UP = "M62 44C60 30 51 16 32 8L38 16 28 15 35 23 26 25C32 32 36 39 38 46Z";
const LEVEL = "M62 44C56 36 40 30 10 30L20 34 11 37 23 38 16 43C26 45 32 46 38 46Z";
const DOWN = "M62 44C60 55 52 62 34 68L39 60 29 60 36 54 28 52C34 49 36 49 38 46Z";
const GLIDE = "M62 44C57 34 40 26 10 22L20 27 11 29 23 32 16 35C26 39 32 44 38 46Z";

/*
 * A cycle is three unhurried beats and then a glide. The curves make each beat
 * swing like a pendulum: slow at the top and bottom, quick through the middle.
 */
const BEATS = 3;
const FLAPPING = 0.56; // Share of the cycle spent beating.
const OUT = "0.39 0.57 0.56 1";
const IN = "0.44 0 0.61 0.43";
const SOFT = "0.45 0.05 0.55 0.95";
const quarters = BEATS * 4;
const WINGS = [...Array.from({ length: quarters + 1 }, (_, i) => [LEVEL, UP, LEVEL, DOWN][i % 4]), GLIDE, LEVEL].join(";");
/* The body sinks as the wings rise, climbs while they beat, and settles in the glide. */
const BODY = [...Array.from({ length: quarters + 1 }, (_, i) => `0 ${(6 - (10 * i) / quarters + [0, 2.5, 0, -2.5][i % 4]).toFixed(1)}`), "0 0", "0 6"].join(";");
const TIMES = [...Array.from({ length: quarters + 1 }, (_, i) => ((FLAPPING * i) / quarters).toFixed(4)), (FLAPPING + (1 - FLAPPING) / 2).toFixed(4), "1"].join(";");
const CURVES = [...Array.from({ length: quarters }, (_, i) => (i % 2 ? IN : OUT)), SOFT, SOFT].join(";");

const still = "(prefers-reduced-motion: reduce)";
const watch = (change: () => void) => {
  const query = window.matchMedia(still);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
};

/* Every moving part of an eagle keeps the same time. */
const timing = (seconds: number, begin: number) => ({
  keyTimes: TIMES,
  keySplines: CURVES,
  calcMode: "spline",
  dur: `${seconds}s`,
  begin: `-${begin}s`,
  repeatCount: "indefinite",
});

function Wing({ seconds, begin, flying }: { seconds: number; begin: number; flying: boolean }) {
  return <path d={LEVEL}>{flying && <animate attributeName="d" values={WINGS} {...timing(seconds, begin)} />}</path>;
}

const flight = (top: number, width: number, seconds: number, start: number): CSSProperties => ({
  top: `${top}%`,
  width,
  animationDuration: `${seconds}s`,
  animationDelay: `-${seconds * start}s`,
  left: `${start * 100}%`,
});

/* With animation the position comes from the keyframes; without it, from `left`. */
const moving = "absolute motion-safe:!left-0 motion-safe:animate-[cross_linear_infinite]";

/** Clouds drifting by and small flocks of eagles flying, behind everything else in the scene. */
export function Sky() {
  /* The wings are animated in SVG, which CSS motion settings do not reach. */
  const flying = useSyncExternalStore(watch, () => !window.matchMedia(still).matches, () => false);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {clouds.map(([top, width, seconds, start]) => (
        <div key={start} className={moving} style={flight(top, width, seconds, start)}>
          <svg viewBox="0 0 200 90" className="w-full fill-neutral-200/70">
            <path d="M34 84a30 30 0 0 1-2-60 30 30 0 0 1 36-6 40 40 0 0 1 72 6 26 26 0 0 1 34 18 22 22 0 0 1-8 42Z" />
          </svg>
        </div>
      ))}
      {birds.map(([top, width, seconds, start], i) => {
        /* A different pace and starting point each, so they do not beat in step. */
        const cycle = { seconds: 4.6 + (i % 3) * 0.4, begin: i * 1.3, flying };
        return (
          <div key={start} className={`${moving} will-change-[translate]`} style={flight(top, width, seconds, start)}>
            <svg viewBox="0 0 100 80" className="w-full overflow-visible fill-ink/80">
              <g>
                {flying && <animateTransform attributeName="transform" type="translate" values={BODY} {...timing(cycle.seconds, cycle.begin)} />}
                {/* The far wing, paler and a little behind. */}
                <g transform="translate(7 -3)" opacity="0.45">
                  <Wing {...cycle} />
                </g>
                {/* Tail, body and head. */}
                <path d="M22 45 5 39l5 7-6 8 20-6c12 6 32 7 45 1l10-2 11-5-9-2c-3-5-11-5-15-1-13-2-33 0-44 6Z" />
                <Wing {...cycle} />
              </g>
            </svg>
          </div>
        );
      })}
    </div>
  );
}

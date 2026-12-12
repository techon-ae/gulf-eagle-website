"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/* What the first screen needs. The truck's frames keep loading behind it. */
const ASSETS = ["/images/story/crane.webp", "/images/story/emblem.webp", "/images/story/lettering.webp"];
const SHORTEST_MS = 1000; // Time to take in the logo, even when everything is cached.
const STALLED_MS = 6000; // Only a guard: a request that never answers must not lock the page.

/* The whole screen with a square hole in it: closed at the centre, or opened past the edges. */
const hole = (from: number, to: number) =>
  `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${from}% ${from}%, ${to}% ${from}%, ${to}% ${to}%, ${from}% ${to}%, ${from}% ${from}%)`;
const CLOSED = hole(50, 50);
const OPEN = hole(-10, 110);

/* Once per visit: coming back to the home page does not load again. */
let seen = false;

/**
 * Opening screen: the full logo while the page loads, then the screen opens
 * from the centre. The page is already there underneath, so search
 * engines and screen readers are not kept waiting.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"loading" | "leaving" | "gone">(() => (seen ? "gone" : "loading"));

  useEffect(() => {
    if (seen) return;
    const page = document.documentElement;
    const overflow = page.style.overflow;
    page.style.overflow = "hidden";

    /* The screen waits for these, and for no less than the shortest time. */
    const start = performance.now();
    let hold = 0;
    let loaded = 0;
    let done = false;
    const total = ASSETS.length + 1;
    const finish = () => {
      if (done) return;
      done = true;
      page.style.overflow = overflow;
      setPhase("leaving");
    };
    const arrived = () => {
      if (done) return;
      const progress = ++loaded / total;
      root.current!.style.setProperty("--p", `${progress}`);
      /* One painted frame at 100% before leaving. */
      if (loaded === total) hold = window.setTimeout(finish, Math.max(0, SHORTEST_MS - (performance.now() - start)));
    };
    for (const src of ASSETS) {
      const image = new window.Image();
      image.onload = image.onerror = arrived;
      image.src = src;
    }
    document.fonts.ready.then(arrived);
    const guard = window.setTimeout(finish, STALLED_MS);

    return () => {
      done = true;
      clearTimeout(guard);
      clearTimeout(hold);
      page.style.overflow = overflow;
    };
  }, []);

  if (phase === "gone") return null;
  const leaving = phase === "leaving";

  return (
    <div
      ref={root}
      data-loader
      aria-hidden="true"
      className={`fixed inset-0 z-50 animate-[loader-out_0s_linear_8s_forwards] text-white motion-reduce:hidden ${leaving ? "pointer-events-none" : ""}`}
      style={{ "--p": 0 } as CSSProperties}
    >
      {/*
       * The screen itself. A square opens from the centre, like the emblem's
       * frame: first in the dark layer, then in the red one under it, which
       * leaves a red edge around the opening.
       */}
      <div
        className="absolute inset-0 bg-brand transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ clipPath: leaving ? OPEN : CLOSED, transitionDelay: "40ms" }}
        onTransitionEnd={() => {
          seen = true;
          setPhase("gone");
        }}
      />
      <div className="absolute inset-0 bg-night transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]" style={{ clipPath: leaving ? OPEN : CLOSED }} />

      <div className={`absolute inset-0 transition-[opacity,scale] duration-300 ${leaving ? "scale-110 opacity-0" : ""}`}>
        <div className="absolute inset-0 flex items-center justify-center px-8">
          <Image src="/images/brand/gec-logo.webp" alt="" width={1200} height={235} unoptimized preload className="h-auto w-full max-w-xl animate-[logo-in_0.5s_cubic-bezier(0.22,1,0.36,1)_both]" />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-6 pb-8 lg:px-14">
          <p className="text-xs leading-relaxed font-bold tracking-[0.3em] uppercase sm:text-sm">
            Gulf Eagle Contracting
            <span className="block text-white/50">Building the UAE since 1994</span>
          </p>
        </div>
        <div className="absolute bottom-0 left-0 h-1 w-full origin-left [scale:var(--p)_1] bg-brand transition-[scale] duration-150" />
      </div>
      <noscript>
        <style>{"[data-loader]{display:none}"}</style>
      </noscript>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { Crane } from "./CraneArt";
import { Sky } from "./Sky";
import { Skyline } from "./Skyline";

type Props = {
  art: { crane?: string };
  services: { slug: string; title: string; short: string }[];
  facts: { value: string; label: string }[];
};

const JIB = 0.246; // Height of the crane's jib, as a share of the stage.
const BLOCK_TOP = 0.52;
const GROUND = 0.48; // Top edge of the dark panel, where the truck stands.
/*
 * The truck turning from front to side: frames cut from a turntable video, each
 * 1200 x 586 with the tyres on the bottom edge. The last one is the side view.
 */
const FRAMES = Array.from({ length: 30 }, (_, i) => `/images/story/turn/${String(i).padStart(2, "0")}.webp?v=3`);
/* How much the picture changes from frame to frame, to play the turn at an even speed. */
const CHANGE = [2.5, 3.4, 6.7, 12.2, 16.1, 15.5, 20.2, 21.5, 19.5, 22.6, 19.1, 22.2, 19.1, 22.2, 20, 22.3, 22.5, 19.9, 22.6, 20.3, 23.6, 20, 23.5, 21.3, 27, 24.7, 20.7, 21.2, 17];
const TRAVEL = CHANGE.reduce((sum, change) => [...sum, sum[sum.length - 1] + change], [0]);
const frameAt = (share: number) => {
  const wanted = share * TRAVEL[TRAVEL.length - 1];
  return TRAVEL.reduce((best, travel, i) => (Math.abs(travel - wanted) < Math.abs(TRAVEL[best] - wanted) ? i : best), 0);
};
/* Wheel hubs on the last frame, as shares of its width. */
const HUBS = [21.67, 35.42, 85.33];
/* How long the truck takes to turn from front to side. */
const TURN_MS = 500;
const TICKER = ["Towers", "Villas", "Steel & K-Span", "Caravans", "Porta cabins", "MEP", "Infrastructure"];


/**
 * Without JavaScript, or with reduced motion, this is a still picture followed by
 * its text. Otherwise the scene is pinned and the page scroll drives it.
 */
export function CraneScene({ art, services, facts }: Props) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const skyline = useRef<HTMLDivElement>(null);
  const road = useRef<HTMLDivElement>(null);
  const city = useRef<HTMLDivElement>(null);
  const tarmac = useRef<HTMLDivElement>(null);
  const crane = useRef<HTMLDivElement>(null);
  const farCrane = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const load = useRef<HTMLDivElement>(null);
  const sling = useRef<SVGSVGElement>(null);
  const hoist = useRef<HTMLDivElement>(null);
  const cable = useRef<HTMLDivElement>(null);
  const trolley = useRef<HTMLDivElement>(null);
  const truck = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const extras = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const ticker = useRef<HTMLDivElement>(null);
  const numbers = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = root.current!;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 560px)").matches) return;
    section.dataset.story = "on";
    const moving = [skyline, road, crane, farCrane, word, load, sling, hoist, cable, trolley, truck, extras, panel, track, ticker].flatMap((r) => r.current ?? []);
    const original = moving.map((el) => el.getAttribute("style") ?? "");
    const counters = numbers.current.flatMap((el) => el ?? []);
    const finals = counters.map((el) => el.textContent ?? "");

    /* Each moving layer goes to the graphics card, so scrolling does not repaint it. */
    for (const el of [skyline, crane, farCrane, truck, panel, track, ticker]) el.current!.style.willChange = "transform";

    /*
     * Driving runs on its own clock, not on the scroll, so it stays steady however
     * the mouse wheel steps: the city and road slide back and the wheels spin.
     */
    const loop = (element: Element, frames: Keyframe[], duration: number) => {
      const animation = element.animate(frames, { duration, iterations: Infinity });
      animation.pause();
      return animation;
    };
    const driving = [
      loop(city.current!, [{ transform: "translateX(0)" }, { transform: "translateX(-33.3333%)" }], 16000),
      loop(tarmac.current!, [{ transform: "translateX(0)" }, { transform: "translateX(-96px)" }], 320),
      ...Array.from(extras.current!.querySelectorAll("[data-wheel]"), (wheel) => loop(wheel, [{ rotate: "0deg" }, { rotate: "360deg" }], 700)),
    ];
    let speed = 0;
    let passed = 0; // How far the truck has left the crane behind, 0 to 1.

    let frame = 0;
    let shown: number | undefined;
    let last = 0;
    let turned: number | undefined;
    let facing = 0;
    let drawn = -1;
    const frames: (ImageBitmap | undefined)[] = [];
    let gone = false;
    FRAMES.forEach(async (src, i) => {
      const bitmap = await createImageBitmap(await (await fetch(src)).blob());
      if (gone) return bitmap.close();
      frames[i] = bitmap;
      drawn = -1;
      request();
    });
    /* The nearest frame at or before the wanted one that has arrived. */
    const show = (wanted: number) => {
      let i = wanted;
      while (i > 0 && !frames[i]) i--;
      const bitmap = frames[i];
      if (i === drawn || !bitmap) return;
      drawn = i;
      const pen = canvas.current!.getContext("2d")!;
      pen.clearRect(0, 0, pen.canvas.width, pen.canvas.height);
      pen.drawImage(bitmap, 0, 0);
    };

    const draw = (time = performance.now()) => {
      frame = 0;
      const scene = stage.current;
      if (!scene) return; // Leaving the page detaches the refs before the cleanup runs.
      const W = scene.clientWidth;
      const H = scene.clientHeight;
      const box = section.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(scene.parentElement!).top) || 0;
      const target = Math.min(1, Math.max(0, (top - box.top) / (box.height - H)));
      const elapsed = time - last > 100 ? 16 : Math.max(0, Math.min(32, time - last));
      const ease = 1 - Math.exp(-elapsed / 90);
      last = time;
      shown = shown === undefined || Math.abs(target - shown) < 0.0005 ? target : shown + (target - shown) * ease;
      const p = shown;
      const span = (a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
      /* How far we are through the stretch of scroll from a to b, eased. */
      const step = (a: number, b: number) => {
        const t = span(a, b);
        return t * t * (3 - 2 * t);
      };
      const fade = step(0.04, 0.13);
      const move = step(0.08, 0.38);
      const rise = step(0.18, 0.34);
      const release = step(0.38, 0.45);
      const ropes = 1 - step(0.27, 0.32);
      const slide = span(0.6, 0.95);

      const block = load.current!;
      const width = block.offsetWidth;
      const slings = width * 0.6; // The sling drawing is 100 x 60.
      const scale = 1 - 0.3 * move;
      const truckTop = H * GROUND - truck.current!.offsetHeight;
      const x = (W / 2 - (block.offsetLeft + width / 2)) * move;
      const y = (truckTop + truck.current!.offsetHeight * 0.15 - H * BLOCK_TOP) * move;
      const centre = block.offsetLeft + width / 2 + x;
      const lift = H * 0.48 * move; // The camera moves down, so the jib leaves the top.
      const hook = H * BLOCK_TOP + y - slings * scale - release * H * 0.5;

      word.current!.style.opacity = `${1 - fade}`;
      word.current!.style.filter = `blur(${fade * 10}px)`;
      crane.current!.style.transform = `translate(${-passed * (W * 0.6 + H * 0.8)}px, ${-lift}px)`;
      block.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      block.style.opacity = `${1 - step(0.4, 0.44)}`;
      sling.current!.style.opacity = `${ropes}`;
      cable.current!.style.left = trolley.current!.style.left = `${centre}px`;
      cable.current!.style.top = trolley.current!.style.top = `${H * JIB - lift}px`;
      cable.current!.style.height = `${Math.max(0, hook - (H * JIB - lift))}px`;
      cable.current!.style.opacity = trolley.current!.style.opacity = `${ropes}`;

      hoist.current!.style.transformOrigin = `${centre}px ${H * JIB - lift}px`;
      hoist.current!.style.setProperty("--sway", `${1 - step(0.18, 0.32)}`);

      const sunk = (1 - rise) * H * (1 - GROUND); // How far the ground is still below its place.

      skyline.current!.style.opacity = "1";
      skyline.current!.style.transform = `translateY(${sunk}px)`;
      road.current!.style.transform = `translateY(${sunk}px)`;
      if (farCrane.current) farCrane.current.style.transform = `translate(${-passed * W * 0.3}px, ${sunk}px)`;
      road.current!.style.opacity = `${Math.min(1, rise * 5)}`;

      /*
       * The turn plays at its own pace once the scroll passes the mark, so a
       * quick flick cannot flash through it and a slow scroll cannot stall it.
       */
      facing = p >= (facing ? 0.44 : 0.48) ? 1 : 0;
      const pace = elapsed / TURN_MS;
      turned = turned === undefined ? facing : facing > turned ? Math.min(facing, turned + pace) : Math.max(facing, turned - pace);
      const t = turned;
      const eased = (t + t * t * (3 - 2 * t)) / 2; // Gentle at both ends.
      show(frameAt(eased));
      truck.current!.style.transform = `translateY(${sunk}px)`;
      truck.current!.style.opacity = `${Math.min(1, rise * 5)}`;
      /* The spinning wheels and the door emblem only fit the finished side view. */
      extras.current!.style.opacity = `${Math.max(0, (t - 0.92) / 0.08)}`;

      /* Pull away once the turn is done, and roll to a stop before turning back. */
      const goal = t === 1 ? 1 : 0;
      speed = goal > speed ? Math.min(goal, speed + elapsed / 900) : Math.max(goal, speed - elapsed / 300);
      passed = goal ? Math.min(1, passed + (speed * elapsed) / 7000) : Math.max(0, passed - elapsed / 500);
      for (const animation of driving) {
        if (speed) {
          animation.updatePlaybackRate(speed);
          animation.play();
        } else animation.pause();
      }

      panel.current!.style.transform = `translateY(${sunk}px)`;
      track.current!.style.transform = `translateX(${-(track.current!.scrollWidth - W) * slide}px)`;
      ticker.current!.style.transform = `translateX(${-(p * W * 0.9)}px)`;

      /* Numbers count up as they slide into view. */
      const count = step(0.68, 0.84);
      counters.forEach((el, i) => {
        el.textContent = finals[i].replace(/\d+/, (n) => `${Math.round(Number(n) * count)}`);
      });
      if (p !== target || t !== facing || speed !== goal || passed !== goal) request();
    };
    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
      driving.forEach((animation) => animation.cancel());
      gone = true;
      frames.forEach((bitmap) => bitmap?.close());
      delete section.dataset.story;
      moving.forEach((el, i) => el.setAttribute("style", original[i]));
      counters.forEach((el, i) => (el.textContent = finals[i]));
    };
  }, []);

  /* A panel that is scrolled sideways must follow keyboard focus, or links would be unreachable. */
  const reveal = (element: HTMLElement) => {
    const section = root.current!;
    if (!section.dataset.story) return;
    const overflow = track.current!.scrollWidth - stage.current!.clientWidth;
    const share = Math.min(1, Math.max(0, (element.getBoundingClientRect().left - track.current!.getBoundingClientRect().left - 40) / overflow));
    const distance = section.offsetHeight - stage.current!.clientHeight;
    const start = section.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage.current!.parentElement!).top);
    window.scrollTo({ top: start + distance * (0.6 + 0.35 * share), behavior: "instant" });
  };

  const column = "flex shrink-0 flex-col justify-center gap-4 px-6 py-10 group-data-[story=on]:pt-4 group-data-[story=on]:pb-14 lg:px-14";

  return (
    <section
      ref={root}
      aria-labelledby="story-heading"
      className="group relative bg-white data-[story=on]:h-[600vh]"
      style={{ "--e": "clamp(58px, 9.4vw, 140px)", "--lw": "calc(var(--e) * 0.936)", "--ts": "min(clamp(240px, 36vw, 540px), calc((100svh - 113px) * 0.66))" } as CSSProperties}
    >
      <h1 id="story-heading" className="sr-only">
        Gulf Eagle Contracting: we are building the UAE since 1994. Civil, steel, caravan and MEP works.
      </h1>
      <div className="group-data-[story=on]:sticky group-data-[story=on]:top-20 group-data-[story=on]:h-[calc(100svh-5rem)] group-data-[story=on]:overflow-hidden lg:group-data-[story=on]:top-[113px] lg:group-data-[story=on]:h-[calc(100svh-113px)]">
        <div ref={stage} aria-hidden="true" className="relative isolate h-[560px] overflow-hidden group-data-[story=on]:h-full lg:h-[660px]">
          <Sky />

          {/* A second crane far off: smaller, paler and facing the other way. */}
          {art.crane && (
            <div ref={farCrane} className="absolute bottom-[52%] left-[3%] hidden aspect-[2/3] h-[40%] opacity-20 sm:block">
              <Image src={art.crane} alt="" fill unoptimized className="-scale-x-100 object-contain object-top" />
            </div>
          )}

          {/* Crane, its mast just right of the name. */}
          <div ref={crane} className="absolute top-0 h-[218%] w-0" style={{ left: "calc(50% + max(var(--e) * 2.4, var(--e) * 2.06 + 34px))" }}>
            <div className="relative aspect-[2/3] h-full -translate-x-[82%]">
              {/* Served as it is: already sized, and resizing softens the thin steelwork. */}
              {art.crane ? <Image src={art.crane} alt="" fill unoptimized preload className="object-contain object-top" /> : <Crane />}
            </div>
          </div>

          <div ref={skyline} className="absolute bottom-[52%] left-0 h-[30%] w-max opacity-0">
            <div ref={city} className="flex h-full w-max">
              <Skyline />
              <Skyline />
              <Skyline />
            </div>
          </div>

          <div ref={word} className="absolute inset-0">
            <p className="absolute top-[32%] hidden text-2xl leading-snug font-medium lg:block" style={{ left: "calc(50% + var(--e) * 0.3)" }}>
              Built to last.
              <br />
              Since 1994.
            </p>
            <div className="absolute h-[calc(var(--e)*0.85)] w-[calc(var(--e)*3.5)]" style={{ left: "calc(50% - var(--e) * 1.44)", top: `calc(${BLOCK_TOP * 100}% + var(--e) * 0.08)` }}>
              <Image src="/images/story/lettering.webp" alt="" fill unoptimized className="object-contain object-left" />
            </div>
            <span
              className="absolute text-center text-[0.625rem] font-bold tracking-[0.2em] whitespace-nowrap uppercase sm:text-sm sm:tracking-[0.4em]"
              style={{ left: "calc(50% - var(--e) * 2.5)", width: "calc(var(--e) * 4.55)", top: `calc(${BLOCK_TOP * 100}% + var(--e) + 18px)` }}
            >
              Civil · Steel · Caravans · MEP
            </span>
          </div>

          <div ref={road} className="absolute bottom-[52%] left-0 z-10 hidden h-4 w-full overflow-hidden bg-neutral-300 opacity-0 group-data-[story=on]:block">
            <div ref={tarmac} className="h-full w-[calc(100%+96px)] bg-[linear-gradient(90deg,#fff_0_48px,transparent_48px)] bg-[length:96px_2px] bg-[position:0_50%] bg-repeat-x" />
          </div>

          <div ref={truck} className="absolute bottom-[52%] z-10 hidden aspect-[1200/586] w-(--ts) opacity-0 group-data-[story=on]:block" style={{ left: "calc(50% - var(--ts) / 2)" }}>
            <canvas ref={canvas} width={1200} height={586} className="size-full" />
            <div ref={extras} className="absolute inset-0 opacity-0">
              {HUBS.map((hub) => (
                <span key={hub} data-wheel className="absolute top-[84.6%] aspect-square w-[7.67%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${hub}%` }}>
                  <Image src="/images/story/wheel.webp" alt="" fill unoptimized />
                </span>
              ))}
              {/* The emblem arrives on the load: it is shown on the cabin's door. */}
              <Image src="/images/story/emblem.webp" alt="" width={480} height={513} unoptimized className="absolute top-[24.7%] left-[60.8%] h-auto w-[4.7%]" />
            </div>
          </div>

          <div ref={trolley} className="absolute h-3 w-10 -translate-x-1/2 -translate-y-1 bg-ink" style={{ left: "calc(50% - var(--e) * 2.03)", top: `${JIB * 100}%` }} />
          <div ref={hoist} className="absolute inset-0 group-data-[story=on]:animate-[sway_3.6s_ease-in-out_infinite_alternate]">
            {/* Two steel lines, as on a real hoist. */}
            <div
              ref={cable}
              className="absolute w-1.5 -translate-x-1/2 border-x border-ink"
              style={{ left: "calc(50% - var(--e) * 2.03)", top: `${JIB * 100}%`, height: `calc(${(BLOCK_TOP - JIB) * 100}% - var(--lw) * 0.6)` }}
            />
            <div ref={load} className="absolute aspect-[480/513] w-(--lw) origin-top" style={{ left: "calc(50% - var(--e) * 2.5)", top: `${BLOCK_TOP * 100}%` }}>
              <svg ref={sling} viewBox="0 0 100 60" className="absolute bottom-full left-0 w-full overflow-visible">
                <path d="M50 8 3 60M50 8 30 60M50 8l20 52M50 8l47 52" stroke="#111" strokeWidth="0.9" fill="none" />
                {/* Pulley block and hook. */}
                <path d="M42-22h16l-2 20H44Z" fill="#e83627" />
                <circle cx="50" cy="-13" r="3.5" fill="#111" />
                <path d="M50-2v7a5 5 0 1 1-6 2" stroke="#111" strokeWidth="2.6" fill="none" strokeLinecap="round" />
                {[3, 97].map((x) => (
                  <circle key={x} cx={x} cy="59" r="2.4" fill="none" stroke="#111" strokeWidth="1.4" />
                ))}
              </svg>
              <Image src="/images/story/emblem.webp" alt="" fill unoptimized preload className="object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.25)]" />
            </div>
          </div>
        </div>

        <div ref={panel} className="relative bg-night text-white group-data-[story=on]:absolute group-data-[story=on]:inset-x-0 group-data-[story=on]:bottom-0 group-data-[story=on]:h-[52%] group-data-[story=on]:overflow-hidden">
          <div
            ref={track}
            onFocus={(e) => reveal(e.target)}
            className="flex flex-wrap group-data-[story=on]:relative group-data-[story=on]:h-full group-data-[story=on]:w-max group-data-[story=on]:flex-nowrap"
          >
            <div className={`${column} w-[min(100vw,34rem)]`}>
              <p className="text-2xl leading-tight font-bold lg:text-4xl">
                We build, fabricate and <span className="text-brand">fit out</span> across the UAE.
              </p>
              <p className="max-w-md text-sm leading-relaxed text-white/70 lg:text-base">
                One privately owned contractor for military, government and private clients, with our own steel, caravan and carpentry facilities.
              </p>
            </div>

            <ul className={`${column} w-full group-data-[story=on]:w-max`}>
              <li className="text-xl font-bold lg:text-2xl">
                Four divisions. <span className="text-brand">One contractor.</span>
              </li>
              <li>
                <ul className="grid gap-4 sm:grid-cols-2 group-data-[story=on]:flex">
                  {services.map((s, i) => {
                    const tone =
                      i === 0 ? "bg-white text-ink" : i === services.length - 1 ? "bg-brand text-white" : "border border-white/15 hover:border-brand";
                    return (
                      <li key={s.slug} className={`relative flex w-full flex-col justify-end rounded-tile p-5 transition-transform group-data-[story=on]:w-52 hover:-translate-y-1 lg:min-h-40 ${tone}`}>
                        <Link href={`/services/${s.slug}`} className="text-lg leading-tight font-bold after:absolute after:inset-0">
                          {s.title}
                        </Link>
                        <p className="mt-2 line-clamp-2 text-sm opacity-70">{s.short}</p>
                      </li>
                    );
                  })}
                </ul>
              </li>
            </ul>

            <dl className={`${column} w-full !flex-row flex-wrap items-center !gap-x-14 group-data-[story=on]:w-max group-data-[story=on]:flex-nowrap`}>
              {facts.map((f, i) => (
                <div key={f.label} className="flex w-32 flex-col-reverse">
                  <dt className="mt-2 text-xs tracking-widest text-white/60 uppercase">{f.label}</dt>
                  <dd ref={(el) => void (numbers.current[i] = el)} className="text-5xl font-bold text-brand tabular-nums lg:text-7xl">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className={`${column} w-[min(100vw,30rem)]`}>
              <p className="text-3xl leading-tight font-bold lg:text-4xl">
                Got something <span className="text-brand">solid</span> to build?
              </p>
              <Link href="/contact" className="inline-flex w-fit items-center gap-3 rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase transition-colors hover:bg-white hover:text-ink">
                Get a quote <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* The trades, on one quiet line along the bottom. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden overflow-hidden border-t border-white/10 group-data-[story=on]:block">
            <div ref={ticker} className="flex w-max items-center gap-6 py-3 text-sm font-semibold tracking-[0.2em] whitespace-nowrap text-white/55 uppercase">
              {[...TICKER, ...TICKER, ...TICKER].map((word, i) => (
                <span key={i} className="flex items-center gap-6">
                  {word}
                  <span className="size-1.5 rounded-full bg-brand" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

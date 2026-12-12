"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { images } from "@/lib/images.generated";
import { chapters, pictures } from "./pictures";

const COUNT = pictures.length;
const DRIFT = 0.085; // pictures per second
const MAX_SPEED = 3.2;
const FADE_FROM = 0.55; // point in each step where the next picture starts to appear

const wrap = (i: number) => ((i % COUNT) + COUNT) % COUNT;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

export function DiveExperience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const push = useRef(0);
  const [loaded, setLoaded] = useState(0);
  const [current, setCurrent] = useState(0);
  const [touched, setTouched] = useState(false);
  const ready = loaded === COUNT;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loadedImages: (HTMLImageElement | undefined)[] = [];
    let position = 0.1;
    let speed = 0;
    let direction = 1;
    let paused = false;
    let dragY: number | null = null;
    let last = performance.now();
    let frame = 0;
    let alive = true;

    pictures.forEach((p, i) => {
      const img = new window.Image();
      img.onload = () => {
        if (!alive) return; // the effect was cleaned up
        loadedImages[i] = img;
        setLoaded((n) => n + 1);
      };
      img.src = images[p.image].src;
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };

    const nudge = (amount: number) => {
      speed = clamp(speed + amount, -MAX_SPEED, MAX_SPEED);
      if (amount) direction = Math.sign(amount);
      setTouched(true);
    };

    /** Draws a photo covering the screen, enlarged about the centre. */
    const draw = (img: HTMLImageElement, zoom: number, alpha: number) => {
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight) * zoom;
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (push.current) {
        nudge(push.current);
        push.current = 0;
      }
      const drift = reduced || paused ? 0 : DRIFT * direction;
      const rate = Math.abs(speed) > DRIFT ? 1.6 : 0.8;
      speed += (drift - speed) * (1 - Math.exp(-rate * dt));
      position += speed * dt;

      const k = Math.floor(position);
      const f = position - k;
      const base = loadedImages[wrap(k)];
      const next = loadedImages[wrap(k + 1)];
      if (base && next) {
        // The zoom carries over: at f = 1 the next picture sits exactly where it starts its own step.
        draw(base, 1.25 + 0.5 * f, 1);
        if (f > FADE_FROM) draw(next, 0.75 + 0.5 * f, smooth((f - FADE_FROM) / (1 - FADE_FROM)));
        ctx.globalAlpha = 1;
      }

      setCurrent(wrap(f > 0.775 ? k + 1 : k));
      if (barRef.current) barRef.current.style.transform = `scaleX(${wrap(position) / COUNT})`;
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      nudge(clamp(e.deltaY * unit, -240, 240) * 0.0022);
    };
    const onDown = (e: PointerEvent) => {
      dragY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (dragY === null) return;
      nudge((dragY - e.clientY) * 0.008);
      dragY = e.clientY;
    };
    const onUp = () => {
      dragY = null;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") nudge(0.9);
      else if (e.key === "ArrowUp" || e.key === "PageUp") nudge(-0.9);
      else if (e.key === " " && !(e.target as HTMLElement).closest("a, button")) paused = !paused;
      else return;
      e.preventDefault();
    };

    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", onKey);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKey);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const chapter = chapters[pictures[current].chapter];
  const next = pictures[wrap(current + 1)];

  return (
    <div className="font-figma fixed inset-0 overflow-hidden bg-ink text-white">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full cursor-grab touch-none active:cursor-grabbing" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-black/60 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/75 to-transparent" />

      <header className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-center px-[6.5vw] pt-7 md:justify-between">
        <nav aria-label="Dive left" className="pointer-events-auto hidden gap-10 text-[13px] font-medium md:flex">
          <Link href="/services" className="hover:underline">Our Services</Link>
          <Link href="/contact" className="hover:underline">Get in Touch</Link>
        </nav>
        <Link href="/" className="pointer-events-auto text-center md:absolute md:left-1/2 md:-translate-x-1/2">
          <span className="block text-3xl font-bold tracking-[0.2em] lg:text-4xl">GULF EAGLE</span>
          <span className="block text-[10px] font-semibold tracking-[0.42em]">CONTRACTING</span>
        </Link>
        <nav aria-label="Dive right" className="pointer-events-auto hidden gap-10 text-[13px] font-medium md:flex">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/projects" className="hover:underline">View Projects</Link>
        </nav>
      </header>

      <div className="pointer-events-none absolute bottom-36 left-5 md:bottom-12 md:left-[4.2vw]">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.28em] uppercase">
          <span aria-hidden="true" className="h-0.5 w-7 bg-brand" />
          {chapter.label}
        </p>
        <h1 key={chapter.label} className="mt-3 text-[11vw] leading-[0.98] font-bold tracking-tight md:text-[clamp(44px,6vw,96px)]">
          {chapter.lines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <span className="block animate-[dive-rise_0.8s_cubic-bezier(.16,1,.3,1)_both]" style={{ animationDelay: `${i * 60}ms` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>
      </div>

      <div className="absolute inset-x-5 bottom-5 flex gap-3 md:inset-x-auto md:right-[4.2vw] md:bottom-12">
        <button
          type="button"
          onClick={() => {
            push.current = 1.5;
          }}
          className="flex min-w-0 flex-1 items-center gap-4 bg-white p-3 text-left text-ink md:min-w-72"
        >
          <span className="relative h-16 w-20 shrink-0 overflow-hidden">
            <Image src={images[next.image].src} alt="" fill sizes="80px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-muted uppercase">Next</span>
            <span className="block truncate text-[15px] font-bold">{next.title}</span>
            <span className="block truncate text-[11px] text-muted">{next.line}</span>
          </span>
          <ArrowUpRight className="hidden size-4 shrink-0 text-brand md:block" />
        </button>
        <div className="bg-white p-4 text-ink">
          <p className="text-3xl leading-none font-bold tabular-nums">
            {String(current + 1).padStart(2, "0")}
            <span className="text-sm text-muted"> / {String(COUNT).padStart(2, "0")}</span>
          </p>
          <p className="mt-2 text-xs text-muted">build stage</p>
        </div>
      </div>

      <p className={`pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[11px] font-semibold tracking-[0.3em] uppercase transition-opacity lg:block ${touched ? "opacity-0" : ""}`}>
        Scroll to dive in
      </p>
      <span ref={barRef} aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-brand" />

      <div className={`absolute inset-0 flex flex-col items-center justify-center bg-ink transition-opacity duration-1000 ${ready ? "pointer-events-none opacity-0" : ""}`}>
        <p className="text-4xl font-bold tracking-[0.2em]">GULF EAGLE</p>
        <span className="mt-6 block h-px w-40 bg-white/20">
          <span className="block h-px origin-left bg-brand transition-transform" style={{ transform: `scaleX(${loaded / COUNT})` }} />
        </span>
      </div>
    </div>
  );
}

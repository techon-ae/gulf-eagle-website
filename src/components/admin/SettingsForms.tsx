"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { resetBrochureAction, saveServicesAction, saveStatsAction, uploadBrochureAction, type ActionResult } from "@/lib/actions/admin";
import type { BrochureSetting, Stat } from "@/lib/settings-shared";
import { Button, Card, inputCls } from "./ui";

function useSave() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const run = (fn: () => Promise<ActionResult>) =>
    start(async () => {
      setMsg(null);
      const r = await fn();
      setMsg(r.ok ? { ok: true, text: "Saved. The website is updated." } : { ok: false, text: r.error });
      if (r.ok) router.refresh();
    });
  const note = msg && (
    <p role="status" className={`text-sm ${msg.ok ? "text-emerald-700" : "text-brand-dark"}`}>{msg.text}</p>
  );
  return { pending, run, note };
}

export function StatsForm({ initial }: { initial: Stat[] }) {
  const [stats, setStats] = useState(initial);
  const { pending, run, note } = useSave();
  const set = (i: number, k: keyof Stat, v: string) => setStats((s) => s.map((x, n) => (n === i ? { ...x, [k]: v } : x)));
  return (
    <Card title="Home page facts">
      <p className="mb-4 text-sm text-muted">Shown in the hero. Use only facts you can prove (1 to 4 items).</p>
      <ul className="grid gap-3">
        {stats.map((s, i) => (
          <li key={i} className="grid grid-cols-[110px_1fr_auto] items-end gap-2">
            <label className="text-xs font-medium">
              Value
              <input value={s.value} maxLength={12} onChange={(e) => set(i, "value", e.target.value)} className={inputCls} />
            </label>
            <label className="text-xs font-medium">
              Label
              <input value={s.label} maxLength={40} onChange={(e) => set(i, "label", e.target.value)} className={inputCls} />
            </label>
            <Button type="button" variant="ghost" onClick={() => setStats((x) => x.filter((_, n) => n !== i))} disabled={stats.length <= 1} aria-label={`Remove ${s.label || "fact"}`}>
              Remove
            </Button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {stats.length < 4 && (
          <Button type="button" variant="ghost" onClick={() => setStats((x) => [...x, { value: "", label: "" }])}>
            + Add fact
          </Button>
        )}
        <Button type="button" disabled={pending} onClick={() => run(() => saveStatsAction(stats))}>
          {pending ? "Saving..." : "Save facts"}
        </Button>
        {note}
      </div>
    </Card>
  );
}

type Svc = { slug: string; title: string; short: string; intro: string };

export function ServicesForm({ initial }: { initial: Svc[] }) {
  const [items, setItems] = useState(initial);
  const { pending, run, note } = useSave();
  const set = (i: number, k: "short" | "intro", v: string) => setItems((s) => s.map((x, n) => (n === i ? { ...x, [k]: v } : x)));
  return (
    <Card title="Service text">
      <p className="mb-4 text-sm text-muted">Separate paragraphs with an empty line. Titles, photos and lists stay as built.</p>
      <div className="grid gap-6">
        {items.map((s, i) => (
          <fieldset key={s.slug} className="rounded-xl border border-line p-4">
            <legend className="px-1 text-sm font-semibold">{s.title}</legend>
            <label className="block text-xs font-medium">
              Card summary
              <input value={s.short} maxLength={200} onChange={(e) => set(i, "short", e.target.value)} className={inputCls} />
            </label>
            <label className="mt-3 block text-xs font-medium">
              Introduction
              <textarea value={s.intro} rows={6} maxLength={4000} onChange={(e) => set(i, "intro", e.target.value)} className={inputCls} />
            </label>
          </fieldset>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button type="button" disabled={pending} onClick={() => run(() => saveServicesAction(items.map(({ slug, short, intro }) => ({ slug, short, intro }))))}>
          {pending ? "Saving..." : "Save services"}
        </Button>
        {note}
      </div>
    </Card>
  );
}

export function BrochureForm({ current, isDefault }: { current: BrochureSetting; isDefault: boolean }) {
  const { pending, run, note } = useSave();
  const [file, setFile] = useState<File | null>(null);
  return (
    <Card title="Company brochure">
      <p className="text-sm">
        Current file:{" "}
        <a href={current.href} target="_blank" rel="noopener" className="font-medium underline-offset-4 hover:underline">
          {isDefault ? "Original brochure" : "Uploaded brochure"} (PDF, {current.size})
        </a>
      </p>
      <label className="mt-4 block text-xs font-medium">
        Replace with a new PDF (max 25 MB)
        <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className={`${inputCls} file:mr-3 file:rounded-full file:border-0 file:bg-surface file:px-3 file:py-1`} />
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          disabled={pending || !file}
          onClick={() =>
            run(() => {
              const fd = new FormData();
              fd.append("file", file!);
              return uploadBrochureAction(fd);
            })
          }
        >
          {pending ? "Uploading..." : "Upload"}
        </Button>
        {!isDefault && (
          <Button type="button" variant="ghost" disabled={pending} onClick={() => run(resetBrochureAction)}>
            Restore original
          </Button>
        )}
        {note}
      </div>
    </Card>
  );
}

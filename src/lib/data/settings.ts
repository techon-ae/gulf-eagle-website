import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { services as baseServices, type Service } from "@/content/pages";
import {
  DEFAULT_BROCHURE,
  DEFAULT_STATS,
  SETTING_KEYS,
  type BrochureSetting,
  type ServiceOverride,
  type Stat,
} from "@/lib/settings-shared";

async function readSetting<T>(key: string): Promise<T | null> {
  if (!process.env.MONGODB_URI) return null;
  const { connectDb } = await import("@/lib/db/mongoose");
  const { SettingModel } = await import("@/lib/db/models");
  await connectDb();
  const doc = await SettingModel.findOne({ key }).lean();
  return (doc?.value as T) ?? null;
}

export async function getStats(): Promise<Stat[]> {
  "use cache";
  cacheLife("max");
  cacheTag("settings");
  const v = await readSetting<Stat[]>(SETTING_KEYS.stats);
  return v?.length ? v : DEFAULT_STATS;
}

export async function getBrochure(): Promise<BrochureSetting> {
  "use cache";
  cacheLife("max");
  cacheTag("settings");
  return (await readSetting<BrochureSetting>(SETTING_KEYS.brochure)) ?? DEFAULT_BROCHURE;
}

/** Services with admin text overrides applied (titles, slugs and images stay in code). */
export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("max");
  cacheTag("settings");
  const o = (await readSetting<Record<string, ServiceOverride>>(SETTING_KEYS.services)) ?? {};
  return baseServices.map((s) => ({
    ...s,
    short: o[s.slug]?.short?.trim() || s.short,
    intro: o[s.slug]?.intro?.filter(Boolean).length ? o[s.slug]!.intro! : s.intro,
  }));
}

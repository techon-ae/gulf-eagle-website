import { NoDb } from "@/components/admin/NoDb";
import { BrochureForm, ServicesForm, StatsForm } from "@/components/admin/SettingsForms";
import { PageTitle } from "@/components/admin/ui";
import { services as base } from "@/content/pages";
import { adminReady } from "@/lib/admin-data";
import { SettingModel } from "@/lib/db/models";
import { DEFAULT_BROCHURE, DEFAULT_STATS, SETTING_KEYS, type BrochureSetting, type ServiceOverride, type Stat } from "@/lib/settings-shared";

export const metadata = { title: "Settings" };

export default async function Settings() {
  if (!(await adminReady())) return (<><PageTitle title="Settings" /><NoDb /></>);
  const docs = await SettingModel.find({ key: { $in: Object.values(SETTING_KEYS) } }).lean();
  const get = <T,>(k: string) => docs.find((d) => d.key === k)?.value as T | undefined;

  const stats = get<Stat[]>(SETTING_KEYS.stats) ?? DEFAULT_STATS;
  const brochure = get<BrochureSetting>(SETTING_KEYS.brochure);
  const over = get<Record<string, ServiceOverride>>(SETTING_KEYS.services) ?? {};
  const svc = base.map((s) => ({
    slug: s.slug,
    title: s.title,
    short: over[s.slug]?.short ?? s.short,
    intro: (over[s.slug]?.intro?.length ? over[s.slug]!.intro! : s.intro).join("\n\n"),
  }));

  return (
    <>
      <PageTitle title="Settings" />
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="grid content-start gap-6">
          <StatsForm initial={stats} />
          <BrochureForm current={brochure ?? DEFAULT_BROCHURE} isDefault={!brochure} />
        </div>
        <ServicesForm initial={svc} />
      </div>
    </>
  );
}

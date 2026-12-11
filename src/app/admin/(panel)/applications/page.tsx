import Link from "next/link";
import { DeleteButton, StatusSelect } from "@/components/admin/ActionButtons";
import { NoDb } from "@/components/admin/NoDb";
import { EmptyState, PageTitle, inputCls } from "@/components/admin/ui";
import { deleteApplicationAction, setApplicationStatusAction } from "@/lib/actions/admin";
import { adminReady, fmtDate } from "@/lib/admin-data";
import { APPLICATION_STATUSES } from "@/lib/careers-shared";
import { ApplicationModel } from "@/lib/db/models";

export const metadata = { title: "Applications" };

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function Applications({ searchParams }: { searchParams: SP }) {
  if (!(await adminReady())) return (<><PageTitle title="Applications" /><NoDb /></>);
  const sp = await searchParams;
  const one = (v: unknown) => (typeof v === "string" ? v : "");
  const status = (APPLICATION_STATUSES as readonly string[]).includes(one(sp.status)) ? one(sp.status) : "";
  const job = one(sp.job).slice(0, 100);

  const filter: Record<string, string> = {};
  if (status) filter.status = status;
  if (job) filter.jobSlug = job;

  const [apps, jobs] = await Promise.all([
    ApplicationModel.find(filter).sort({ createdAt: -1 }).limit(300).lean(),
    ApplicationModel.aggregate<{ _id: string; title: string }>([{ $group: { _id: "$jobSlug", title: { $first: "$jobTitle" } } }, { $sort: { title: 1 } }]),
  ]);

  return (
    <>
      <PageTitle title={`Applications (${apps.length})`} />
      <form className="mb-5 flex flex-wrap items-end gap-3" method="get">
        <label className="text-sm font-medium">
          Job
          <select name="job" defaultValue={job} className={`${inputCls} min-w-56`}>
            <option value="">All jobs</option>
            {jobs.map((j) => (
              <option key={j._id} value={j._id}>{j.title || j._id}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Status
          <select name="status" defaultValue={status} className={`${inputCls} min-w-40 capitalize`}>
            <option value="">All</option>
            {APPLICATION_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <button className="min-h-11 rounded-full bg-ink px-5 text-sm font-medium text-white">Filter</button>
        {(job || status) && <Link href="/admin/applications" className="min-h-11 py-3 text-sm underline">Clear</Link>}
      </form>

      {apps.length === 0 ? (
        <EmptyState title="No applications match" />
      ) : (
        <ul className="grid gap-4">
          {apps.map((a) => {
            const id = String(a._id);
            return (
              <li key={id} className="rounded-tile border border-line bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-semibold">{a.name}</p>
                    <p className="text-sm text-muted">{a.jobTitle} · {fmtDate(a.createdAt)}</p>
                    <p className="mt-2 text-sm">
                      <a href={`mailto:${a.email}`} className="underline-offset-4 hover:underline">{a.email}</a>
                      {" · "}
                      <a href={`tel:${a.phone}`} className="underline-offset-4 hover:underline">{a.phone}</a>
                      {a.experience && <> · {a.experience} experience</>}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusSelect label={`Status for ${a.name}`} value={a.status} options={APPLICATION_STATUSES} action={setApplicationStatusAction.bind(null, id)} />
                    <a
                      href={`/api/admin/applications/${id}/cv`}
                      className="inline-flex min-h-10 items-center rounded-full bg-surface px-4 text-sm font-medium hover:bg-line"
                    >
                      Download CV
                    </a>
                    <DeleteButton action={deleteApplicationAction.bind(null, id)} confirmText={`Delete the application from ${a.name}, including the CV?`} />
                  </div>
                </div>
                {a.coverNote && <p className="mt-3 border-t border-line pt-3 text-sm whitespace-pre-line text-ink/80">{a.coverNote}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

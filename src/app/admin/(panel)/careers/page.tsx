import Link from "next/link";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { NoDb } from "@/components/admin/NoDb";
import { Badge, ButtonLink, EmptyState, PageTitle } from "@/components/admin/ui";
import { deleteJobAction } from "@/lib/actions/admin";
import { adminReady, fmtDate } from "@/lib/admin-data";
import { jobTypeLabel, type JobType } from "@/lib/careers-shared";
import { ApplicationModel, JobModel } from "@/lib/db/models";

export const metadata = { title: "Careers" };

export default async function AdminCareers() {
  if (!(await adminReady())) return (<><PageTitle title="Careers" /><NoDb /></>);
  const [jobs, counts] = await Promise.all([
    JobModel.find({}, { description: 0 }).sort({ status: -1, createdAt: -1 }).lean(),
    ApplicationModel.aggregate<{ _id: string; n: number }>([{ $group: { _id: "$jobSlug", n: { $sum: 1 } } }]),
  ]);
  const count = new Map(counts.map((c) => [c._id, c.n]));

  return (
    <>
      <PageTitle title="Careers">
        <ButtonLink href="/admin/careers/new" variant="brand">
          + New job
        </ButtonLink>
      </PageTitle>
      {jobs.length === 0 ? (
        <EmptyState title="No jobs posted">
          While no job is open, the careers page shows a general application form.
        </EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-tile border border-line bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs text-muted uppercase">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Applications</th>
                <th className="px-4 py-3 font-medium">Posted</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {jobs.map((j) => {
                const id = String(j._id);
                return (
                  <tr key={id}>
                    <td className="px-4 py-3">
                      <Link href={`/admin/careers/${id}`} className="font-medium hover:text-brand">{j.title}</Link>
                      <span className="block text-xs text-muted">{j.department} · {j.location}</span>
                    </td>
                    <td className="px-4 py-3">{jobTypeLabel[j.jobType as JobType]}</td>
                    <td className="px-4 py-3">{j.status === "open" ? <Badge tone="green">Open</Badge> : <Badge>Closed</Badge>}</td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/applications?job=${j.slug}`} className="underline-offset-4 hover:underline">
                        {count.get(j.slug) ?? 0}
                      </Link>
                    </td>
                    <td className="px-4 py-3">{fmtDate(j.createdAt)}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <Link href={`/admin/careers/${id}`} className="mr-3 underline-offset-4 hover:underline">Edit</Link>
                      <DeleteButton action={deleteJobAction.bind(null, id)} confirmText={`Delete "${j.title}"? Applications are kept.`} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

import Link from "next/link";
import { NoDb } from "@/components/admin/NoDb";
import { Badge, Card, PageTitle } from "@/components/admin/ui";
import { adminReady, fmtDate } from "@/lib/admin-data";
import { ApplicationModel, InquiryModel, JobModel, ProjectModel } from "@/lib/db/models";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  if (!(await adminReady())) return (<><PageTitle title="Dashboard" /><NoDb /></>);

  const [projects, published, openJobs, newApps, newInq, recentApps, recentInq] = await Promise.all([
    ProjectModel.countDocuments(),
    ProjectModel.countDocuments({ published: true }),
    JobModel.countDocuments({ status: "open" }),
    ApplicationModel.countDocuments({ status: "new" }),
    InquiryModel.countDocuments({ status: "new" }),
    ApplicationModel.find().sort({ createdAt: -1 }).limit(5).lean(),
    InquiryModel.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  const tiles = [
    { label: "Projects", value: projects, note: `${published} published`, href: "/admin/projects" },
    { label: "Open jobs", value: openJobs, href: "/admin/careers" },
    { label: "New applications", value: newApps, href: "/admin/applications?status=new" },
    { label: "New inquiries", value: newInq, href: "/admin/inquiries?status=new" },
  ];

  return (
    <>
      <PageTitle title="Dashboard" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="rounded-tile border border-line bg-white p-5 hover:border-ink">
            <p className="text-sm text-muted">{t.label}</p>
            <p className="mt-1 font-display text-4xl font-bold">{t.value}</p>
            {t.note && <p className="mt-1 text-xs text-muted">{t.note}</p>}
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Latest applications">
          {recentApps.length ? (
            <ul className="divide-y divide-line text-sm">
              {recentApps.map((a) => (
                <li key={String(a._id)} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="min-w-0">
                    <span className="font-medium">{a.name}</span>
                    <span className="block truncate text-muted">{a.jobTitle}</span>
                  </span>
                  <span className="shrink-0 text-right text-xs text-muted">
                    <Badge tone={a.status === "new" ? "red" : "grey"}>{a.status}</Badge>
                    <span className="mt-1 block">{fmtDate(a.createdAt)}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">No applications yet.</p>
          )}
        </Card>
        <Card title="Latest inquiries">
          {recentInq.length ? (
            <ul className="divide-y divide-line text-sm">
              {recentInq.map((q) => (
                <li key={String(q._id)} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="min-w-0">
                    <span className="font-medium">{q.name}</span>
                    <span className="block truncate text-muted">{q.message}</span>
                  </span>
                  <span className="shrink-0 text-right text-xs text-muted">
                    <Badge tone={q.status === "new" ? "red" : "grey"}>{q.status}</Badge>
                    <span className="mt-1 block">{fmtDate(q.createdAt)}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">No inquiries yet.</p>
          )}
        </Card>
      </div>
    </>
  );
}

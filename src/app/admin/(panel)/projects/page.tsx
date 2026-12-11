import Link from "next/link";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { NoDb } from "@/components/admin/NoDb";
import { Badge, ButtonLink, EmptyState, PageTitle } from "@/components/admin/ui";
import { deleteProjectAction } from "@/lib/actions/admin";
import { adminReady } from "@/lib/admin-data";
import { ProjectModel } from "@/lib/db/models";
import { categoryLabel, statusLabel, type ProjectCategory, type ProjectStatus } from "@/lib/projects-shared";

export const metadata = { title: "Projects" };

export default async function AdminProjects() {
  if (!(await adminReady())) return (<><PageTitle title="Projects" /><NoDb /></>);
  const list = await ProjectModel.find({}, { title: 1, slug: 1, status: 1, category: 1, featured: 1, published: 1, endYear: 1, "gallery.alt": 1, cover: 1 })
    .sort({ featured: -1, endYear: -1, title: 1 })
    .lean();

  return (
    <>
      <PageTitle title={`Projects (${list.length})`}>
        <ButtonLink href="/admin/projects/new" variant="brand">
          + New project
        </ButtonLink>
      </PageTitle>
      {list.length === 0 ? (
        <EmptyState title="No projects yet">Add one, or run the seed script to import the brochure projects.</EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-tile border border-line bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs text-muted uppercase">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Year</th>
                <th className="px-4 py-3 font-medium">Photos</th>
                <th className="px-4 py-3 font-medium">Visibility</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {list.map((p) => {
                const id = String(p._id);
                return (
                  <tr key={id}>
                    <td className="px-4 py-3">
                      <Link href={`/admin/projects/${id}`} className="font-medium hover:text-brand">
                        {p.title}
                      </Link>
                      {p.featured && <span className="ml-2"><Badge tone="dark">Featured</Badge></span>}
                    </td>
                    <td className="px-4 py-3">{categoryLabel[p.category as ProjectCategory]}</td>
                    <td className="px-4 py-3">{statusLabel[p.status as ProjectStatus]}</td>
                    <td className="px-4 py-3">{p.endYear ?? ""}</td>
                    <td className="px-4 py-3">{(p.cover ? 1 : 0) + (p.gallery?.length ?? 0)}</td>
                    <td className="px-4 py-3">
                      {p.published ? <Badge tone="green">Published</Badge> : <Badge>Draft</Badge>}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <Link href={`/admin/projects/${id}`} className="mr-3 underline-offset-4 hover:underline">
                        Edit
                      </Link>
                      <DeleteButton action={deleteProjectAction.bind(null, id)} confirmText={`Delete "${p.title}"? This cannot be undone.`} />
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

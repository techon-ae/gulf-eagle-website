import Link from "next/link";
import { categoryLabel, type Project } from "@/lib/projects-shared";

/** Compact list of projects (table on desktop, stacked rows on mobile). */
export function ProjectTable({ projects }: { projects: Project[] }) {
  return (
    <div className="overflow-hidden rounded-tile border border-line">
      <table className="w-full text-left text-[0.9375rem]">
        <thead className="hidden bg-surface text-sm text-muted md:table-header-group">
          <tr>
            <th scope="col" className="px-5 py-4 font-medium">
              Year
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Project
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Location
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Client
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Category
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {projects.map((p) => (
            <tr key={p.slug} className="grid gap-1 px-5 py-4 md:table-row md:p-0">
              <td className="text-sm text-muted md:px-5 md:py-4 md:text-[0.9375rem] md:text-ink">
                {p.endYear ?? p.startYear ?? "-"}
              </td>
              <td className="font-medium md:px-5 md:py-4">
                <Link href={`/projects/${p.slug}`} className="hover:text-brand hover:underline">
                  {p.title}
                </Link>
              </td>
              <td className="text-muted md:px-5 md:py-4">{p.location ?? "-"}</td>
              <td className="text-muted md:px-5 md:py-4">{p.client ?? "-"}</td>
              <td className="md:px-5 md:py-4">
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium">{categoryLabel[p.category]}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

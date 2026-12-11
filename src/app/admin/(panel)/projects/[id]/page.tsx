import { isValidObjectId } from "mongoose";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { NoDb } from "@/components/admin/NoDb";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { ButtonLink, PageTitle } from "@/components/admin/ui";
import { deleteProjectAction } from "@/lib/actions/admin";
import { adminReady, projectToForm } from "@/lib/admin-data";
import { ProjectModel } from "@/lib/db/models";

export const metadata = { title: "Edit project" };

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!(await adminReady())) return (<><PageTitle title="Edit project" /><NoDb /></>);
  if (!isValidObjectId(id)) notFound();
  const doc = await ProjectModel.findById(id).lean();
  if (!doc) notFound();

  return (
    <>
      <PageTitle title={doc.title}>
        {doc.published && (
          <ButtonLink href={`/projects/${doc.slug}`} variant="ghost" target="_blank">
            View on site
          </ButtonLink>
        )}
        <DeleteButton
          action={deleteProjectAction.bind(null, id)}
          confirmText={`Delete "${doc.title}"? This cannot be undone.`}
          redirectTo="/admin/projects"
        />
      </PageTitle>
      <ProjectForm id={id} initial={projectToForm(doc as unknown as Record<string, unknown>)} />
    </>
  );
}

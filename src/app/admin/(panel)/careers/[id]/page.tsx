import { isValidObjectId } from "mongoose";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { JobForm } from "@/components/admin/JobForm";
import { NoDb } from "@/components/admin/NoDb";
import { ButtonLink, PageTitle } from "@/components/admin/ui";
import { deleteJobAction } from "@/lib/actions/admin";
import { adminReady, jobToForm } from "@/lib/admin-data";
import { JobModel } from "@/lib/db/models";

export const metadata = { title: "Edit job" };

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!(await adminReady())) return (<><PageTitle title="Edit job" /><NoDb /></>);
  if (!isValidObjectId(id)) notFound();
  const doc = await JobModel.findById(id).lean();
  if (!doc) notFound();

  return (
    <>
      <PageTitle title={doc.title}>
        <ButtonLink href={`/admin/applications?job=${doc.slug}`} variant="ghost">Applications</ButtonLink>
        {doc.status === "open" && (
          <ButtonLink href={`/careers/${doc.slug}`} variant="ghost" target="_blank">View on site</ButtonLink>
        )}
        <DeleteButton action={deleteJobAction.bind(null, id)} confirmText={`Delete "${doc.title}"?`} redirectTo="/admin/careers" />
      </PageTitle>
      <JobForm id={id} initial={jobToForm(doc as unknown as Record<string, unknown>)} />
    </>
  );
}

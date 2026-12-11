import { NoDb } from "@/components/admin/NoDb";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { PageTitle } from "@/components/admin/ui";
import { adminReady } from "@/lib/admin-data";

export const metadata = { title: "New project" };

export default async function NewProject() {
  const ok = await adminReady();
  return (
    <>
      <PageTitle title="New project" />
      {ok ? <ProjectForm id={null} /> : <NoDb />}
    </>
  );
}

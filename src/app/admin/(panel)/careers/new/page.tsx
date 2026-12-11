import { JobForm } from "@/components/admin/JobForm";
import { NoDb } from "@/components/admin/NoDb";
import { PageTitle } from "@/components/admin/ui";
import { adminReady } from "@/lib/admin-data";

export const metadata = { title: "New job" };

export default async function NewJob() {
  const ok = await adminReady();
  return (
    <>
      <PageTitle title="New job" />
      {ok ? <JobForm id={null} /> : <NoDb />}
    </>
  );
}

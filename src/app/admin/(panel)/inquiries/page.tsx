import Link from "next/link";
import { DeleteButton, StatusSelect } from "@/components/admin/ActionButtons";
import { NoDb } from "@/components/admin/NoDb";
import { EmptyState, PageTitle } from "@/components/admin/ui";
import { deleteInquiryAction, setInquiryStatusAction } from "@/lib/actions/admin";
import { adminReady, fmtDate } from "@/lib/admin-data";
import { InquiryModel } from "@/lib/db/models";

export const metadata = { title: "Inquiries" };

const STATUSES = ["new", "read", "replied", "archived"] as const;

export default async function Inquiries({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (!(await adminReady())) return (<><PageTitle title="Inquiries" /><NoDb /></>);
  const raw = (await searchParams).status;
  const status = STATUSES.find((s) => s === raw) ?? "";
  const list = await InquiryModel.find(status ? { status } : { status: { $ne: "archived" } })
    .sort({ createdAt: -1 })
    .limit(300)
    .lean();

  return (
    <>
      <PageTitle title="Inquiries" />
      <nav aria-label="Filter by status" className="mb-5 flex flex-wrap gap-2 text-sm">
        {[["", "Inbox"], ...STATUSES.map((s) => [s, s])].map(([v, l]) => (
          <Link
            key={v || "all"}
            href={v ? `/admin/inquiries?status=${v}` : "/admin/inquiries"}
            aria-current={status === v ? "page" : undefined}
            className={`rounded-full px-4 py-2 capitalize ${status === v ? "bg-ink text-white" : "bg-white ring-1 ring-line hover:ring-ink"}`}
          >
            {l}
          </Link>
        ))}
      </nav>
      {list.length === 0 ? (
        <EmptyState title="Nothing here" />
      ) : (
        <ul className="grid gap-4">
          {list.map((q) => {
            const id = String(q._id);
            return (
              <li key={id} className="rounded-tile border border-line bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">{q.name}</p>
                    <p className="text-sm text-muted">
                      <a href={`mailto:${q.email}`} className="underline-offset-4 hover:underline">{q.email}</a>
                      {q.phone && <> · <a href={`tel:${q.phone}`} className="underline-offset-4 hover:underline">{q.phone}</a></>}
                      {" · "}{fmtDate(q.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusSelect label={`Status for ${q.name}`} value={q.status} options={STATUSES} action={setInquiryStatusAction.bind(null, id)} />
                    <DeleteButton action={deleteInquiryAction.bind(null, id)} confirmText={`Delete the message from ${q.name}?`} />
                  </div>
                </div>
                <p className="mt-3 border-t border-line pt-3 text-sm whitespace-pre-line">{q.message}</p>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

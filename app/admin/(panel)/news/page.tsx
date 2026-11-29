import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { listNews } from "@/lib/services/news.service";
import { deleteNews } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { PageHeader } from "../PageHeader";

export default async function AdminNewsPage() {
  await requireAdmin();
  const items = (await listNews()).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <>
      <PageHeader title="News" action={{ href: "/admin/news/new", label: "+ Write article" }} />
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No articles yet.{" "}
          <Link href="/admin/news/new" className="font-semibold text-sky-700 underline">
            Write the first one
          </Link>
          .
        </div>
      ) : (
        <div className="overflow-x-auto border-y border-slate-200 bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Article</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((n) => (
                <tr key={n.id}>
                  {/* w-full + max-w-0: take the leftover width so long titles can't push the actions off screen */}
                  <td className="w-full max-w-0 px-4 py-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={n.image} alt="" className="h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover" />
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900">{n.title}</div>
                        <div className="truncate text-xs text-slate-500">{n.title_en}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs capitalize text-slate-600">{n.category}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">{n.publishedAt}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/news/${n.slug}`}
                        target="_blank"
                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                      >
                        View
                      </Link>
                      <Link
                        href={`/admin/news/${n.id}`}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-50"
                      >
                        Edit
                      </Link>
                      <DeleteButton id={n.id} action={deleteNews} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

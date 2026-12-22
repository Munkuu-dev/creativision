import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { listProducts } from "@/lib/services/product.service";
import { deleteProduct } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { PageHeader } from "../PageHeader";

export default async function AdminProductsPage() {
  await requireAdmin();
  const products = await listProducts();

  return (
    <>
      <PageHeader title="Products" action={{ href: "/admin/products/new", label: "+ Add product" }} />
      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No products yet.{" "}
          <Link href="/admin/products/new" className="font-semibold text-sky-700 underline">
            Add the first one
          </Link>
          .
        </div>
      ) : (
        <div className="overflow-x-auto border-y border-slate-200 bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Manual</th>
                <th className="px-4 py-3">Video</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id}>
                  {/* w-full + max-w-0: take the leftover width so long names can't push the actions off screen */}
                  <td className="w-full max-w-0 px-4 py-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt="" className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 bg-white object-contain" />
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900">{p.name}</div>
                        <div className="truncate text-xs text-slate-500">
                          {p.name_en} · {p.name_jp}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {p.manualPdf ? (
                      <a href={p.manualPdf} target="_blank" rel="noopener noreferrer" className="text-sky-700 underline">
                        PDF
                      </a>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {p.videoUrl ? (
                      <a href={p.videoUrl} target="_blank" rel="noopener noreferrer" className="text-sky-700 underline">
                        YouTube
                      </a>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">{p.updatedAt.slice(0, 10)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/devices/${p.slug}`}
                        target="_blank"
                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                      >
                        View
                      </Link>
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-50"
                      >
                        Edit
                      </Link>
                      <DeleteButton id={p.id} action={deleteProduct} />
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

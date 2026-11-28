import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { listNews } from "@/lib/services/news.service";
import { listProducts } from "@/lib/services/product.service";
import { PageHeader } from "./PageHeader";

export default async function AdminDashboard() {
  await requireAdmin();
  const [products, news] = await Promise.all([listProducts(), listNews()]);

  const cards = [
    {
      title: "Products",
      count: products.length,
      href: "/admin/products",
      newHref: "/admin/products/new",
      newLabel: "Add product",
    },
    { title: "News", count: news.length, href: "/admin/news", newHref: "/admin/news/new", newLabel: "Write article" },
  ];

  return (
    <>
      <PageHeader title="Dashboard" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{c.title}</div>
            <div className="mt-1 text-4xl font-extrabold text-slate-900">{c.count}</div>
            <p className="text-xs text-slate-500">created in the admin panel</p>
            <div className="mt-5 flex gap-2">
              <Link
                href={c.newHref}
                className="rounded-lg bg-sky-600 px-3 py-2 text-xs font-bold text-white hover:bg-sky-700"
              >
                {c.newLabel}
              </Link>
              <Link href={c.href} className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                Manage →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

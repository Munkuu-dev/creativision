import Link from "next/link";

export function PageHeader({ title, action }: { title: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{title}</h1>
      {action && (
        <Link
          href={action.href}
          className="rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-sky-700"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}

import { requireAdmin } from "@/lib/admin/auth";
import { listAdminUsers } from "@/lib/services/admin-user.service";
import { removeAdmin } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { PageHeader } from "../PageHeader";
import { AddAdminForm } from "./AddAdminForm";

export default async function AdminUsersPage() {
  const me = await requireAdmin();
  const users = await listAdminUsers();

  return (
    <>
      <PageHeader title="Admins" />
      <p className="mb-4 text-sm text-slate-600">
        These emails can sign in to the admin panel with the shared admin password.
      </p>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4">
        <AddAdminForm />
      </div>

      <div className="overflow-x-auto border-y border-slate-200 bg-white">
        <table className="w-full min-w-[520px] text-sm">
          <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Added by</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((u) => (
              <tr key={u.email}>
                <td className="w-full max-w-0 px-4 py-3">
                  <span className="block truncate font-semibold text-slate-900">{u.email}</span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                  {u.fromEnv ? "ADMIN_EMAILS (server setting)" : (u.addedBy ?? "—")}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  {u.email === me ? (
                    <span className="text-xs font-semibold text-slate-400">You</span>
                  ) : u.fromEnv ? (
                    <span className="text-xs text-slate-400">Locked</span>
                  ) : (
                    <DeleteButton id={u.email} action={removeAdmin} />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

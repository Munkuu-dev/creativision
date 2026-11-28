import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin, isAdminConfigured } from "@/lib/admin/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Admin login", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
        <div className="text-center space-y-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" className="mx-auto h-10 w-auto" />
          <h1 className="text-lg font-bold text-slate-900">Admin panel</h1>
          <p className="text-xs text-slate-500">Sign in to manage products and news.</p>
        </div>
        {!isAdminConfigured() && (
          <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
            ADMIN_PASSWORD is not set. Add it to <code>.env.local</code> and restart the server.
          </p>
        )}
        <LoginForm />
      </div>
    </div>
  );
}

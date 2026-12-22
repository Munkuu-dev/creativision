"use client";

import { useActionState, useEffect, useRef } from "react";
import { addAdmin } from "@/app/admin/actions";
import { ErrorBanner, Label, inputClass } from "@/components/admin/FormParts";

export function AddAdminForm() {
  const [state, action, pending] = useActionState(addAdmin, undefined);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the field after a successful add.
  useEffect(() => {
    if (!pending && !state?.error) formRef.current?.reset();
  }, [pending, state]);

  return (
    <form ref={formRef} action={action} className="space-y-3">
      <ErrorBanner message={state?.error} />
      <Label htmlFor="new-admin-email">Add an admin email</Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="new-admin-email"
          name="email"
          type="email"
          required
          placeholder="name@example.com"
          className={`${inputClass} sm:flex-1`}
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-sky-700 disabled:opacity-60"
        >
          {pending ? "Adding…" : "Add"}
        </button>
      </div>
    </form>
  );
}

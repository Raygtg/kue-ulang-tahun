"use client";

import { useActionState } from "react";
import { promoteToAdmin, type AdminActionState } from "@/lib/actions/admin-users";

const initialState: AdminActionState = { error: null };

export default function PromoteAdminForm() {
  const [state, formAction, isPending] = useActionState(promoteToAdmin, initialState);

  return (
    <form action={formAction} className="space-y-2">
      <div className="flex items-center gap-3">
        <input
          type="email"
          name="email"
          required
          placeholder="email@contoh.com"
          className="flex-1 rounded-lg border border-[#3B2417]/15 bg-white px-4 py-2.5 text-sm outline-none transition-all duration-200 focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98] disabled:opacity-60"
        >
          {isPending ? "..." : "Jadikan admin"}
        </button>
      </div>
      {state.error && <p className="text-xs text-[#993556]">{state.error}</p>}
      {state.success && <p className="text-xs text-[#27500A]">Berhasil dijadikan admin.</p>}
    </form>
  );
}
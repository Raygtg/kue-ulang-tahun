"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, type AuthState } from "@/lib/actions/auth";

const initialState: AuthState = { error: null };

export default function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(requestPasswordReset, initialState);

  if (state.success) {
    return (
      <div className="animate-auth-fade-in-up rounded-lg bg-[#EAF3DE] border border-[#97C459]/40 px-4 py-4 text-sm text-[#27500A]">
        <p className="font-medium mb-1">Cek email kamu</p>
        <p className="text-[#27500A]/80">
          Kalau email itu terdaftar, kami sudah kirim link buat reset password.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <div className="rounded-lg bg-[#FBEAF0] border border-[#F0997B]/40 px-4 py-3 text-sm text-[#993556]">
          {state.error}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#3B2417] mb-1.5">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          required
          className="w-full rounded-lg border border-[#3B2417]/15 bg-white px-4 py-2.5 text-sm text-[#3B2417] placeholder:text-[#3B2417]/35 outline-none transition-all duration-200 focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-[#D1477A] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98] disabled:opacity-60"
      >
        {isPending ? "Mengirim..." : "Kirim link reset"}
      </button>

      <p className="text-center text-sm text-[#3B2417]/60 pt-2">
        <Link href="/login" className="font-medium text-[#D1477A] hover:text-[#A6355F] transition-colors">
          ← Kembali ke login
        </Link>
      </p>
    </form>
  );
}
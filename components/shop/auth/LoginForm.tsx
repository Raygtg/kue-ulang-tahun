"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, type AuthState } from "@/lib/actions/auth";

const initialState: AuthState = { error: null };

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(signIn, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div
        className={`grid transition-all duration-300 ease-out ${
          state.error ? "grid-rows-[1fr] opacity-100 mb-1" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-lg bg-[#FBEAF0] border border-[#F0997B]/40 px-4 py-3 text-sm text-[#993556]">
            {state.error}
          </div>
        </div>
      </div>

      <div className="animate-auth-fade-in-up" style={{ animationDelay: "0.12s" }}>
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

      <div className="animate-auth-fade-in-up" style={{ animationDelay: "0.2s" }}>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="password" className="block text-sm font-medium text-[#3B2417]">
            Password
          </label>
          <Link
            href="/lupa-password"
            className="text-xs font-medium text-[#D1477A] hover:text-[#A6355F] transition-colors"
          >
            Lupa password?
          </Link>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          required
          className="w-full rounded-lg border border-[#3B2417]/15 bg-white px-4 py-2.5 text-sm text-[#3B2417] placeholder:text-[#3B2417]/35 outline-none transition-all duration-200 focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
        />
      </div>

      <div className="animate-auth-fade-in-up" style={{ animationDelay: "0.28s" }}>
        <button
          type="submit"
          disabled={isPending}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#D1477A] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98] disabled:opacity-60 disabled:active:scale-100 mt-2"
        >
          {isPending && (
            <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
          )}
          {isPending ? "Masuk..." : "Masuk"}
        </button>

        <p className="text-center text-sm text-[#3B2417]/60 pt-4">
          Belum punya akun?{" "}
          <Link
            href="/register"
            className="font-medium text-[#D1477A] hover:text-[#A6355F] transition-colors"
          >
            Daftar
          </Link>
        </p>
      </div>
    </form>
  );
}
"use client";

import { useActionState, useEffect, useState } from "react";
import { updateProfile, type ProfileState } from "@/lib/actions/profile";

const initialState: ProfileState = { error: null };

export default function ProfileForm({ name, phone }: { name: string; phone: string }) {
  const [state, formAction, isPending] = useActionState(updateProfile, initialState);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    if (state.success) {
      setShowSaved(true);
      const t = setTimeout(() => setShowSaved(false), 2500);
      return () => clearTimeout(t);
    }
  }, [state.success]);

  return (
    <form action={formAction} className="space-y-4">
      <div
        className={`grid transition-all duration-300 ease-out ${
          state.error ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-lg bg-[#FBEAF0] border border-[#F0997B]/40 px-4 py-3 text-sm text-[#993556]">
            {state.error}
          </div>
        </div>
      </div>

      <div
        className={`grid transition-all duration-300 ease-out ${
          showSaved ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-lg bg-[#EAF3DE] border border-[#97C459]/40 px-4 py-3 text-sm text-[#27500A]">
            Perubahan tersimpan.
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[#3B2417] mb-1.5">
          Nama lengkap
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={name}
          placeholder="Nama kamu"
          required
          className="w-full rounded-lg border border-[#3B2417]/15 bg-white px-4 py-2.5 text-sm text-[#3B2417] outline-none transition-all duration-200 focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-[#3B2417] mb-1.5">
          Nomor telepon
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          defaultValue={phone}
          placeholder="08xxxxxxxxxx"
          className="w-full rounded-lg border border-[#3B2417]/15 bg-white px-4 py-2.5 text-sm text-[#3B2417] outline-none transition-all duration-200 focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
        />
        <p className="mt-1 text-xs text-[#3B2417]/50">
          Dipakai untuk mempercepat isi data saat checkout.
        </p>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98] disabled:opacity-60"
      >
        {isPending ? "Menyimpan..." : "Simpan perubahan"}
      </button>
    </form>
  );
}
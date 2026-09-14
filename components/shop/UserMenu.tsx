"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut } from "@/lib/actions/auth";

type UserMenuProps = {
  fullName: string | null;
  avatarUrl: string | null;
};

export default function UserMenu({ fullName, avatarUrl }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const initial = fullName?.charAt(0).toUpperCase() ?? "U";

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 group"
      >
        <div className="h-9 w-9 rounded-full overflow-hidden bg-white border border-[#3B2417]/10 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatarUrl} alt={fullName ?? "Profil"} className="h-full w-full object-cover" />
          ) : (
            <span className="font-[var(--font-fraunces)] text-sm text-[#D1477A]">{initial}</span>
          )}
        </div>
        <span className="hidden sm:block text-sm font-medium text-[#3B2417] group-hover:text-[#D1477A] transition-colors">
          {fullName ?? "Profil"}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className={`hidden sm:block text-[#3B2417]/40 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        className={`absolute right-0 top-full mt-2 w-48 origin-top-right rounded-xl bg-white border border-[#3B2417]/10 shadow-lg shadow-[#3B2417]/10 overflow-hidden transition-all duration-150 ease-out ${
          open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <Link
          href="/profil"
          onClick={() => setOpen(false)}
          className="block px-4 py-2.5 text-sm text-[#3B2417] hover:bg-[#FBEAF0] transition-colors"
        >
          Profil saya
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            className="w-full text-left px-4 py-2.5 text-sm text-[#993556] hover:bg-[#FBEAF0] transition-colors"
          >
            Keluar
          </button>
        </form>
      </div>
    </div>
  );
}
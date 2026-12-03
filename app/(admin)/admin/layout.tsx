"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/shop/Logo";
import { signOut } from "@/lib/actions/auth";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/produk", label: "Produk" },
  { href: "/admin/pesanan", label: "Pesanan" },
  { href: "/admin/tim", label: "Tim" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-[#FBF1E7]">
      <aside className="w-64 shrink-0 border-r border-[#3B2417]/10 bg-white flex flex-col">
        <div className="px-6 py-6 border-b border-[#3B2417]/10">
          <Logo variant="dark" href="/admin/produk" />
          <p className="mt-1 text-xs text-[#3B2417]/40">Panel Admin</p>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative block rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#D1477A] text-white shadow-sm shadow-[#D1477A]/30"
                    : "text-[#3B2417]/70 hover:bg-[#FBEAF0] hover:text-[#3B2417]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-5 border-t border-[#3B2417]/10">
          <form action={signOut}>
            <button
              type="submit"
              className="w-full rounded-lg border border-[#3B2417]/15 px-4 py-2.5 text-left text-sm font-medium text-[#3B2417]/70 transition-all duration-200 hover:bg-[#FBEAF0] hover:border-[#D1477A]/30 hover:text-[#993556]"
            >
              Keluar
            </button>
          </form>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import Logo from "@/components/shop/Logo";
import UserMenu from "@/components/shop/UserMenu";

function NavLink({
  href,
  label,
  icon,
  id,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  id?: string;
}) {
  return (
    <Link
      href={href}
      id={id}
      className="group relative flex items-center gap-1.5 px-3 py-2 rounded-full text-[#3B2417]/70 hover:text-[#D1477A] transition-colors duration-200"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[#FBEAF0] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
      <span className="opacity-0 -translate-x-1 scale-75 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100">
        {icon}
      </span>
      <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
        {label}
      </span>
    </Link>
  );
}

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile: { full_name: string | null; avatar_url: string | null } | null = null;
  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("full_name, avatar_url")
      .eq("id", user.id)
      .single();
    profile = data;
  }

  return (
    <div>
      <header className="sticky top-0 z-50 bg-[#FBF1E7]/90 backdrop-blur-md border-b border-[#3B2417]/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo variant="dark" href="/" />

          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            <NavLink
              href="/produk"
              label="Produk"
              icon={
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none">
                  <rect x="3" y="3" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="11" y="3" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="3" y="11" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="11" y="11" width="6" height="6" rx="1.5" fill="currentColor" />
                </svg>
              }
            />
            <NavLink
              id="cart-badge"
              href="/keranjang"
              label="Keranjang"
              icon={
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3 4h2l1.5 9.5a1.5 1.5 0 001.5 1.3h6a1.5 1.5 0 001.5-1.3L17 7H5.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="8" cy="17" r="1.3" fill="currentColor" />
                  <circle cx="14" cy="17" r="1.3" fill="currentColor" />
                </svg>
              }
            />
            {user && (
              <NavLink
                href="/pesanan"
                label="Pesanan Saya"
                icon={
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none">
                    <rect x="4" y="2.5" width="12" height="15" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M7 7h6M7 10.5h6M7 14h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                }
              />
            )}
          </nav>

          {user ? (
            <UserMenu fullName={profile?.full_name ?? null} avatarUrl={profile?.avatar_url ?? null} />
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-medium text-[#3B2417]/70 hover:text-[#D1477A] transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-[#D1477A] px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98]"
              >
                Daftar
              </Link>
            </div>
          )}
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types/profile";
import Reveal from "@/components/shop/Reveal";
import Counter from "@/components/shop/Counter";
import ProfileForm from "@/components/shop/ProfileForm";
import LogoutButton from "@/components/shop/LogoutButton";
import AvatarUploader from "@/components/shop/AvatarUploader";
import { signOut } from "@/lib/actions/auth";

const dotPatternStyle = {
  backgroundImage: "radial-gradient(rgba(59,36,23,0.06) 1px, transparent 1px)",
  backgroundSize: "26px 26px",
};

export default async function ProfilPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { count: orderCount } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  const p = profile as Profile | null;
  const fullName = p?.full_name ?? "";
  const phone = p?.phone ?? "";
  const avatarUrl = p?.avatar_url ?? null;
  const joinedDate = user.created_at
    ? new Date(user.created_at).toLocaleDateString("id-ID", { month: "long", year: "numeric" })
    : "-";
  const initial = (fullName || user.email || "?").charAt(0).toUpperCase();

  return (
    <div className="bg-[#FBF1E7] min-h-screen" style={dotPatternStyle}>
      {/* ================= HEADER ================= */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pt-8 md:pt-12">
        <div
          className="relative overflow-hidden rounded-[2rem] px-6 md:px-12 py-12 md:py-16 shadow-2xl shadow-[#D1477A]/20"
          style={{ background: "linear-gradient(135deg, #E0578A 0%, #D1477A 55%, #A6355F 100%)" }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="pointer-events-none absolute -top-14 -right-10 h-56 w-56 rounded-full bg-white/10 animate-float-slow" />

          <Reveal className="relative flex flex-col md:flex-row items-center md:items-end gap-5 text-center md:text-left">
            <AvatarUploader initialUrl={avatarUrl} initial={initial} />
            <div>
              <p className="text-sm text-white/70 mb-1">Halo,</p>
              <h1 className="font-[var(--font-fraunces)] text-3xl text-white">
                {fullName || "Pelanggan CakeHub"}
              </h1>
              <p className="mt-1 text-sm text-white/70">{user.email}</p>
              <span className="inline-block mt-3 rounded-full bg-white/15 px-3 py-1 text-xs text-white">
                Bergabung sejak {joinedDate}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= KONTEN ================= */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Reveal delay={100} className="md:col-span-2">
          <div className="rounded-2xl bg-white border border-[#3B2417]/10 p-6 md:p-8 h-full">
            <h2 className="font-[var(--font-fraunces)] text-xl text-[#3B2417] mb-1">Edit profil</h2>
            <p className="text-sm text-[#3B2417]/55 mb-6">
              Data ini dipakai untuk mempermudah proses pemesanan kamu.
            </p>
            <ProfileForm name={fullName} phone={phone} />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="rounded-2xl bg-white border border-[#3B2417]/10 p-6 h-full flex flex-col justify-between">
            <div>
              <h2 className="font-[var(--font-fraunces)] text-xl text-[#3B2417] mb-6">
                Ringkasan akun
              </h2>

              <div className="text-center mb-6">
                <p className="font-[var(--font-fraunces)] text-4xl text-[#D1477A]">
                  <Counter target={orderCount ?? 0} />
                </p>
                <p className="mt-1 text-sm text-[#3B2417]/60">Total pesanan</p>
              </div>

              <Link
                href="/pesanan"
                className="block w-full text-center rounded-lg bg-[#FBEAF0] px-4 py-2.5 text-sm font-medium text-[#D1477A] transition-all duration-200 hover:bg-[#F6D5E0] active:scale-[0.98] mb-3"
              >
                Lihat riwayat pesanan
              </Link>
            </div>

            <LogoutButton action={signOut} />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
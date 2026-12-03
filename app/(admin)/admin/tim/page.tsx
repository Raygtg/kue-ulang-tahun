import { createClient } from "@/lib/supabase/server";
import Reveal from "@/components/shop/Reveal";
import PromoteAdminForm from "@/components/admin/PromoteAdminForm";
import { demoteAdmin } from "@/lib/actions/admin-users";

type AdminRow = { id: string; email: string; full_name: string | null };

export default async function TimPage() {
  const supabase = await createClient();
  const { data: admins, error } = await supabase.rpc("list_admins");

  return (
    <div className="p-8 max-w-2xl">
      <Reveal>
        <h1 className="font-[var(--font-fraunces)] text-2xl text-[#3B2417] mb-1">Tim Admin</h1>
        <p className="text-sm text-[#3B2417]/50 mb-8">
          Kelola siapa saja yang punya akses ke panel admin.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="rounded-2xl bg-white border border-[#3B2417]/10 p-6 mb-6">
          <h2 className="text-sm font-semibold text-[#3B2417] mb-1">Tambah admin baru</h2>
          <p className="text-xs text-[#3B2417]/50 mb-4">
            Orang tersebut harus sudah punya akun (daftar dulu lewat halaman /register).
          </p>
          <PromoteAdminForm />
        </div>
      </Reveal>

      {error && (
        <div className="rounded-xl bg-[#FBEAF0] border border-[#F0997B]/40 px-5 py-4 text-sm text-[#993556]">
          Gagal memuat data: {error.message}
        </div>
      )}

      {!error && (
        <Reveal delay={140}>
          <div className="rounded-2xl bg-white border border-[#3B2417]/10 divide-y divide-[#3B2417]/8">
            {((admins as AdminRow[]) ?? []).map((admin) => (
              <div key={admin.id} className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="text-sm font-medium text-[#3B2417]">{admin.full_name ?? "-"}</p>
                  <p className="text-xs text-[#3B2417]/50">{admin.email}</p>
                </div>
                <form action={demoteAdmin.bind(null, admin.id)}>
                  <button
                    type="submit"
                    className="text-xs font-medium text-[#993556]/70 hover:text-[#993556] transition-colors"
                  >
                    Cabut akses
                  </button>
                </form>
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
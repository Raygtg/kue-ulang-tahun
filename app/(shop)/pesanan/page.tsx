import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Order } from "@/lib/types/order";
import { ORDER_STATUS_LABEL } from "@/lib/types/order";
import Reveal from "@/components/shop/Reveal";

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatTanggal(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function statusBadgeClass(status: string) {
  switch (status) {
    case "selesai":
      return "bg-[#EAF3DE] text-[#27500A]";
    case "diproses":
      return "bg-[#E3EEF9] text-[#1A4C82]";
    case "dibatalkan":
      return "bg-[#FBEAF0] text-[#993556]";
    default:
      return "bg-[#FDF1DC] text-[#8A5A0C]";
  }
}

export default async function RiwayatPesananPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: orders, error } = user
    ? await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
    : { data: null, error: null };

  return (
    <div className="bg-[#FBF1E7] min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Reveal>
          <p className="text-sm font-medium text-[#D1477A] mb-2">Akun</p>
          <h1 className="font-[var(--font-fraunces)] text-4xl text-[#3B2417] mb-10">
            Riwayat Pesanan
          </h1>
        </Reveal>

        {!user && (
          <Reveal delay={100}>
            <div className="rounded-2xl border border-dashed border-[#3B2417]/20 bg-white/50 px-6 py-16 text-center">
              <p className="text-[#3B2417]/60 mb-4">Login dulu buat lihat riwayat pesanan kamu.</p>
              <Link
                href="/login"
                className="inline-block rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F]"
              >
                Login sekarang
              </Link>
            </div>
          </Reveal>
        )}

        {error && (
          <div className="rounded-xl bg-[#FBEAF0] border border-[#F0997B]/40 px-5 py-4 text-sm text-[#993556]">
            Gagal memuat pesanan: {error.message}
          </div>
        )}

        {user && !error && orders?.length === 0 && (
          <Reveal delay={100}>
            <div className="rounded-2xl border border-dashed border-[#3B2417]/20 bg-white/50 px-6 py-16 text-center">
              <p className="text-[#3B2417]/60 mb-4">Kamu belum pernah pesan kue.</p>
              <Link
                href="/produk"
                className="inline-block rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F]"
              >
                Lihat katalog kue
              </Link>
            </div>
          </Reveal>
        )}

        {user && !error && orders && orders.length > 0 && (
          <div className="space-y-3">
            {(orders as Order[]).map((order, i) => (
              <Reveal key={order.id} delay={(i % 8) * 60}>
                <Link
                  href={`/pesanan/${order.id}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-white border border-[#3B2417]/10 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#3B2417]/5"
                >
                  <div>
                    <p className="font-medium text-[#3B2417] group-hover:text-[#D1477A] transition-colors">
                      Pesanan #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-xs text-[#3B2417]/50 mt-1">
                      Diambil {formatTanggal(order.pickup_date)}
                      {order.created_at && ` · Dipesan ${formatTanggal(order.created_at)}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-[var(--font-fraunces)] text-[#D1477A]">
                      {formatRupiah(order.total_amount)}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusBadgeClass(
                        order.status
                      )}`}
                    >
                      {ORDER_STATUS_LABEL[order.status] ?? order.status}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
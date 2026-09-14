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

export default async function PesananPage() {
  const supabase = await createClient();

  const { data: orders, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="p-8">
      <Reveal>
        <h1 className="font-[var(--font-fraunces)] text-2xl text-[#3B2417] mb-1">Pesanan</h1>
        <p className="text-sm text-[#3B2417]/50 mb-8">Daftar pesanan kue yang masuk dari pelanggan.</p>
      </Reveal>

      {error && (
        <div className="rounded-xl bg-[#FBEAF0] border border-[#F0997B]/40 px-5 py-4 text-sm text-[#993556]">
          Gagal memuat pesanan: {error.message}
        </div>
      )}

      {!error && orders?.length === 0 && (
        <Reveal delay={100}>
          <div className="rounded-2xl border border-dashed border-[#3B2417]/20 bg-white/50 px-6 py-16 text-center text-[#3B2417]/50">
            Belum ada pesanan masuk.
          </div>
        </Reveal>
      )}

      {!error && orders && orders.length > 0 && (
        <Reveal delay={100}>
          <div className="overflow-hidden rounded-2xl border border-[#3B2417]/10 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-[#FBEAF0]/60 text-left text-[#3B2417]/50">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Pelanggan</th>
                  <th className="px-5 py-3.5 font-medium">Tanggal ambil</th>
                  <th className="px-5 py-3.5 font-medium">Total</th>
                  <th className="px-5 py-3.5 font-medium">Status</th>
                  <th className="px-5 py-3.5 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3B2417]/8">
                {(orders as Order[]).map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-[#FBEAF0]/40">
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-[#3B2417]">{order.customer_name}</div>
                      <div className="text-[#3B2417]/50 text-xs">{order.customer_phone}</div>
                    </td>
                    <td className="px-5 py-3.5 text-[#3B2417]/70">
                      {formatTanggal(order.pickup_date)}
                    </td>
                    <td className="px-5 py-3.5 text-[#3B2417]/70">
                      {formatRupiah(order.total_amount)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadgeClass(
                          order.status
                        )}`}
                      >
                        {ORDER_STATUS_LABEL[order.status] ?? order.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/admin/pesanan/${order.id}`}
                        className="font-medium text-[#D1477A] hover:text-[#A6355F] transition-colors"
                      >
                        Lihat detail
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      )}
    </div>
  );
}
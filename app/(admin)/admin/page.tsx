import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Order } from "@/lib/types/order";
import { ORDER_STATUS_LABEL } from "@/lib/types/order";
import Reveal from "@/components/shop/Reveal";
import Counter from "@/components/shop/Counter";

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatTanggal(value: string) {
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(new Date(value));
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

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: totalOrders },
    { count: pendingOrders },
    { count: totalProducts },
    { data: paidPayments },
    { data: recentOrders },
  ] = await Promise.all([
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("payments").select("amount").eq("status", "paid"),
    supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(5),
  ]);

  const totalRevenue = (paidPayments ?? []).reduce((sum, p) => sum + p.amount, 0);

  const stats = [
    { label: "Pesanan masuk", value: totalOrders ?? 0, suffix: "" },
    { label: "Menunggu konfirmasi", value: pendingOrders ?? 0, suffix: "" },
    { label: "Produk aktif", value: totalProducts ?? 0, suffix: "" },
  ];

  return (
    <div className="p-8">
      <Reveal>
        <h1 className="font-[var(--font-fraunces)] text-2xl text-[#3B2417] mb-1">Dashboard</h1>
        <p className="text-sm text-[#3B2417]/50 mb-8">Ringkasan performa toko kamu.</p>
      </Reveal>

      <Reveal delay={60}>
        <div className="rounded-2xl bg-[#D1477A] p-6 mb-5 text-white">
          <p className="text-sm text-white/70 mb-1">Total pendapatan (terbayar)</p>
          <p className="font-[var(--font-fraunces)] text-4xl">{formatRupiah(totalRevenue)}</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={120 + i * 60}>
            <div className="rounded-2xl bg-white border border-[#3B2417]/10 p-6">
              <p className="font-[var(--font-fraunces)] text-3xl text-[#D1477A]">
                <Counter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm text-[#3B2417]/50 mt-1">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={300}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-[var(--font-fraunces)] text-xl text-[#3B2417]">Pesanan terbaru</h2>
          <Link href="/admin/pesanan" className="text-sm font-medium text-[#D1477A] hover:text-[#A6355F] transition-colors">
            Lihat semua →
          </Link>
        </div>

        {recentOrders && recentOrders.length > 0 ? (
          <div className="overflow-hidden rounded-2xl border border-[#3B2417]/10 bg-white">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[#3B2417]/8">
                {(recentOrders as Order[]).map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-[#FBEAF0]/40">
                    <td className="px-5 py-3.5">
                      <Link href={`/admin/pesanan/${order.id}`} className="font-medium text-[#3B2417] hover:text-[#D1477A] transition-colors">
                        {order.customer_name}
                      </Link>
                      {order.created_at && (
                        <span className="text-xs text-[#3B2417]/40 ml-2">
                          {formatTanggal(order.created_at)}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-[#3B2417]/70">{formatRupiah(order.total_amount)}</td>
                    <td className="px-5 py-3.5 text-right">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadgeClass(order.status)}`}>
                        {ORDER_STATUS_LABEL[order.status] ?? order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#3B2417]/20 bg-white/50 px-6 py-12 text-center text-[#3B2417]/50">
            Belum ada pesanan masuk.
          </div>
        )}
      </Reveal>
    </div>
  );
}
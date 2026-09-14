import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Order, OrderItem, Payment } from "@/lib/types/order";
import { ORDER_STATUS_LABEL } from "@/lib/types/order";
import PayButton from "@/components/shop/PayButton";
import CancelOrderButton from "@/components/shop/CancelOrderButton";
import OrderProgress from "@/components/shop/OrderProgress";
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

type PesananDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PesananDetailPage({ params }: PesananDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const { data: order, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !order) {
    notFound();
  }

  const o = order as Order;

  const { data: items } = await supabase
    .from("order_items")
    .select("*, products(name)")
    .eq("order_id", id);

  const { data: payment } = await supabase
    .from("payments")
    .select("*")
    .eq("order_id", id)
    .maybeSingle();

  const orderItems = (items ?? []).map((item) => ({
    ...item,
    product_name: (item as { products?: { name: string } | null }).products?.name,
  })) as OrderItem[];

  return (
    <div className="bg-[#FBF1E7] min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <Link href="/produk" className="text-sm text-[#3B2417]/50 hover:text-[#D1477A] transition-colors">
          ← Lanjut belanja
        </Link>

        <Reveal>
          <div className="mt-6 flex items-center justify-between">
            <h1 className="font-[var(--font-fraunces)] text-3xl text-[#3B2417]">Pesanan Kamu</h1>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusBadgeClass(
                o.status
              )}`}
            >
              {ORDER_STATUS_LABEL[o.status] ?? o.status}
            </span>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <div className="mt-4">
            <OrderProgress status={o.status} />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-6 rounded-2xl bg-white border border-[#3B2417]/10 p-6">
            <dl className="grid grid-cols-2 gap-y-3 text-sm">
              <dt className="text-[#3B2417]/50">Nama penerima</dt>
              <dd className="text-[#3B2417] font-medium">{o.customer_name}</dd>

              <dt className="text-[#3B2417]/50">No. telepon</dt>
              <dd className="text-[#3B2417]">{o.customer_phone}</dd>

              <dt className="text-[#3B2417]/50">Tanggal ambil</dt>
              <dd className="text-[#3B2417]">{formatTanggal(o.pickup_date)}</dd>

              {o.custom_note && (
                <>
                  <dt className="text-[#3B2417]/50">Catatan</dt>
                  <dd className="text-[#3B2417]">{o.custom_note}</dd>
                </>
              )}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-4 overflow-hidden rounded-2xl border border-[#3B2417]/10 bg-white">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[#3B2417]/8">
                {orderItems.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-3.5 text-[#3B2417]">
                      {item.product_name ?? "Produk sudah dihapus"}
                    </td>
                    <td className="px-5 py-3.5 text-center text-[#3B2417]/60">×{item.quantity}</td>
                    <td className="px-5 py-3.5 text-right text-[#3B2417]/70">
                      {formatRupiah(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-[#3B2417]/10">
                  <td colSpan={2} className="px-5 py-3.5 text-right font-medium text-[#3B2417]">
                    Total
                  </td>
                  <td className="px-5 py-3.5 text-right font-[var(--font-fraunces)] text-lg text-[#D1477A]">
                    {formatRupiah(o.total_amount)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-6 space-y-3">
            {o.status === "pending" && (!payment || (payment as Payment).status !== "paid") && (
              <>
                <PayButton orderId={o.id} />
                <CancelOrderButton orderId={o.id} />
              </>
            )}

            {payment && (payment as Payment).status === "paid" && (
              <div className="rounded-lg bg-[#EAF3DE] border border-[#97C459]/40 px-4 py-3 text-sm text-[#27500A] text-center">
                Pembayaran berhasil, pesanan kamu sedang diproses.
              </div>
            )}

            {o.status === "dibatalkan" && (
              <div className="rounded-lg bg-[#FBEAF0] border border-[#F0997B]/40 px-4 py-3 text-sm text-[#993556] text-center">
                Pesanan ini dibatalkan.
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
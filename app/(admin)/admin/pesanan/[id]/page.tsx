import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import OrderStatusForm from "@/components/admin/OrderStatusForm";
import type { Order, OrderItem, Payment } from "@/lib/types/order";
import PayButton from "@/components/shop/PayButton";

type PesananDetailPageProps = {
  params: Promise<{ id: string }>;
};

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

function formatTanggalWaktu(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export default async function PesananDetailPage({
  params,
}: PesananDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .single();

  if (orderError || !order) {
    notFound();
  }

  // Ambil item pesanan sekaligus nama produknya (join ke tabel products)
  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .select("*, products(name)")
    .eq("order_id", id);

  // Pesanan bisa saja belum punya data payment (belum bayar / Midtrans
  // belum terhubung), jadi pakai maybeSingle supaya tidak error kalau kosong.
  const { data: payment } = await supabase
    .from("payments")
    .select("*")
    .eq("order_id", id)
    .maybeSingle();

  const orderItems = (items ?? []).map((item) => ({
    ...item,
    product_name: (item as { products?: { name: string } | null }).products
      ?.name,
  })) as OrderItem[];

  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-neutral-900 mb-1">
          Detail pesanan
        </h1>
        <p className="text-sm text-neutral-500">
          Pesanan dari {(order as Order).customer_name}.
        </p>
      </div>

      {/* Info pelanggan & pesanan */}
      <div className="rounded-md border border-neutral-200 bg-white p-5 mb-4">
        <dl className="grid grid-cols-2 gap-y-3 text-sm">
          <dt className="text-neutral-500">Nama pelanggan</dt>
          <dd className="text-neutral-900 font-medium">
            {(order as Order).customer_name}
          </dd>

          <dt className="text-neutral-500">No. telepon</dt>
          <dd className="text-neutral-900">{(order as Order).customer_phone}</dd>

          <dt className="text-neutral-500">Tanggal ambil</dt>
          <dd className="text-neutral-900">
            {formatTanggal((order as Order).pickup_date)}
          </dd>

          <dt className="text-neutral-500">Catatan</dt>
          <dd className="text-neutral-900">
            {(order as Order).custom_note || "-"}
          </dd>

          <dt className="text-neutral-500">Dipesan pada</dt>
          <dd className="text-neutral-900">
            {(order as Order).created_at
              ? formatTanggalWaktu((order as Order).created_at as string)
              : "-"}
          </dd>
        </dl>
      </div>

      {/* Item pesanan */}
      {itemsError && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 mb-4">
          Gagal memuat item pesanan: {itemsError.message}
        </div>
      )}

      {!itemsError && (
        <div className="overflow-hidden rounded-md border border-neutral-200 mb-4">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 text-left text-neutral-500">
              <tr>
                <th className="px-4 py-3 font-medium">Produk</th>
                <th className="px-4 py-3 font-medium text-right">Qty</th>
                <th className="px-4 py-3 font-medium text-right">Harga satuan</th>
                <th className="px-4 py-3 font-medium text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {orderItems.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 text-neutral-900">
                    {item.product_name ?? "Produk sudah dihapus"}
                  </td>
                  <td className="px-4 py-3 text-right text-neutral-600">
                    {item.quantity}
                  </td>
                  <td className="px-4 py-3 text-right text-neutral-600">
                    {formatRupiah(item.price)}
                  </td>
                  <td className="px-4 py-3 text-right text-neutral-600">
                    {formatRupiah(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-neutral-200">
                <td colSpan={3} className="px-4 py-3 text-right font-medium text-neutral-900">
                  Total
                </td>
                <td className="px-4 py-3 text-right font-semibold text-neutral-900">
                  {formatRupiah((order as Order).total_amount)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {/* Info pembayaran */}
      <div className="rounded-md border border-neutral-200 bg-white p-5 mb-4">
        <h2 className="text-sm font-semibold text-neutral-900 mb-3">
          Pembayaran
        </h2>
        {payment ? (
          <dl className="grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-neutral-500">Metode</dt>
            <dd className="text-neutral-900">
              {(payment as Payment).method ?? "-"}
            </dd>

            <dt className="text-neutral-500">Status</dt>
            <dd className="text-neutral-900">{(payment as Payment).status}</dd>

            <dt className="text-neutral-500">Jumlah</dt>
            <dd className="text-neutral-900">
              {formatRupiah((payment as Payment).amount)}
            </dd>

            <dt className="text-neutral-500">Dibayar pada</dt>
            <dd className="text-neutral-900">
              {(payment as Payment).paid_at
                ? formatTanggalWaktu((payment as Payment).paid_at as string)
                : "Belum dibayar"}
            </dd>
          </dl>
        ) : (
          <p className="text-sm text-neutral-500">
            Belum ada data pembayaran untuk pesanan ini.
          </p>
        )}
      </div>

      {/* Update status */}
      <div className="rounded-md border border-neutral-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-neutral-900 mb-3">
          Update status pesanan
        </h2>
        <OrderStatusForm
          orderId={(order as Order).id}
          currentStatus={(order as Order).status}
        />
      </div>
    </div>
  );
}

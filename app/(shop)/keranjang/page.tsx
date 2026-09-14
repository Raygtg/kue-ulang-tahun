"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCartStore, useCartTotals } from "@/store/cartStore";
import { createClient } from "@/lib/supabase/client";
import { createOrder } from "@/lib/actions/checkout";
import Reveal from "@/components/shop/Reveal";
import CartItemRow from "@/components/shop/CartItemRow";

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function tomorrowDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export default function KeranjangPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const { totalPrice } = useCartTotals();
  const router = useRouter();

  const [hydrated, setHydrated] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [form, setForm] = useState({
    customer_name: "",
    customer_phone: "",
    pickup_date: tomorrowDate(),
    custom_note: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cegah hydration mismatch: baca cart cuma setelah mount di client
  useEffect(() => {
    setHydrated(true);
  }, []);

  // Cek status login + prefill nama/telepon dari profil
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      setIsLoggedIn(!!user);
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, phone")
          .eq("id", user.id)
          .single();
        setForm((f) => ({
          ...f,
          customer_name: profile?.full_name ?? f.customer_name,
          customer_phone: profile?.phone ?? f.customer_phone,
        }));
      }
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const result = await createOrder({
      ...form,
      items: items.map((i) => ({
        product_id: i.product_id,
        quantity: i.quantity,
        price: i.price,
      })),
    });

    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    clearCart();
    router.push(`/pesanan/${result.orderId}`);
  }

  if (!hydrated) {
    return (
      <div className="bg-[#FBF1E7] min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-16 animate-pulse">
          <div className="h-4 w-20 bg-[#3B2417]/10 rounded mb-2" />
          <div className="h-10 w-64 bg-[#3B2417]/10 rounded mb-10" />
          <div className="grid md:grid-cols-[1fr_360px] gap-10">
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 rounded-xl bg-white border border-[#3B2417]/10" />
              ))}
            </div>
            <div className="h-80 rounded-2xl bg-white border border-[#3B2417]/10" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF1E7] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <Reveal>
          <p className="text-sm font-medium text-[#D1477A] mb-2">Keranjang</p>
          <h1 className="font-[var(--font-fraunces)] text-4xl text-[#3B2417] mb-10">
            Keranjang Kamu
            {items.length > 0 && (
              <span className="ml-3 align-middle text-base font-sans font-normal text-[#3B2417]/40">
                {items.length} item
              </span>
            )}
          </h1>
        </Reveal>

        {items.length === 0 ? (
          <Reveal delay={100}>
            <div className="rounded-2xl border border-dashed border-[#3B2417]/20 bg-white/50 px-6 py-16 text-center">
              <p className="text-[#3B2417]/60 mb-4">Keranjang kamu masih kosong.</p>
              <Link
                href="/produk"
                className="inline-block rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F]"
              >
                Lihat katalog kue
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="grid md:grid-cols-[1fr_360px] gap-10">
            {/* Daftar item */}
            <Reveal delay={80}>
              <div className="space-y-4">
                {items.map((item) => (
                  <CartItemRow
                    key={item.product_id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </Reveal>

            {/* Ringkasan + form checkout */}
            <Reveal delay={160}>
              <div className="rounded-2xl bg-white border border-[#3B2417]/10 p-6 sticky top-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-[#3B2417]/60">Total</span>
                  <span className="font-[var(--font-fraunces)] text-xl text-[#D1477A]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                {isLoggedIn === false ? (
                  <div className="rounded-lg bg-[#FBEAF0] border border-[#F0997B]/40 px-4 py-4 text-sm text-[#993556]">
                    <p className="mb-3">Login dulu untuk melanjutkan pemesanan.</p>
                    <Link
                      href="/login"
                      className="inline-block rounded-lg bg-[#D1477A] px-4 py-2 text-xs font-medium text-white hover:bg-[#A6355F] transition-colors"
                    >
                      Login sekarang
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <div className="rounded-lg bg-[#FBEAF0] border border-[#F0997B]/40 px-4 py-3 text-sm text-[#993556]">
                        {error}
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-medium text-[#3B2417] mb-1.5">
                        Nama penerima
                      </label>
                      <input
                        type="text"
                        required
                        value={form.customer_name}
                        onChange={(e) => setForm((f) => ({ ...f, customer_name: e.target.value }))}
                        className="w-full rounded-lg border border-[#3B2417]/15 bg-white px-3 py-2 text-sm outline-none focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#3B2417] mb-1.5">
                        Nomor telepon
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.customer_phone}
                        onChange={(e) => setForm((f) => ({ ...f, customer_phone: e.target.value }))}
                        className="w-full rounded-lg border border-[#3B2417]/15 bg-white px-3 py-2 text-sm outline-none focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#3B2417] mb-1.5">
                        Tanggal ambil
                      </label>
                      <input
                        type="date"
                        required
                        min={tomorrowDate()}
                        value={form.pickup_date}
                        onChange={(e) => setForm((f) => ({ ...f, pickup_date: e.target.value }))}
                        className="w-full rounded-lg border border-[#3B2417]/15 bg-white px-3 py-2 text-sm outline-none focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#3B2417] mb-1.5">
                        Catatan (opsional)
                      </label>
                      <textarea
                        rows={3}
                        value={form.custom_note}
                        onChange={(e) => setForm((f) => ({ ...f, custom_note: e.target.value }))}
                        placeholder="Contoh: tulisan di kue, warna, dsb."
                        className="w-full rounded-lg border border-[#3B2417]/15 bg-white px-3 py-2 text-sm outline-none focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-lg bg-[#D1477A] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98] disabled:opacity-60"
                    >
                      {submitting ? "Memproses..." : "Buat Pesanan"}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </div>
  );
}
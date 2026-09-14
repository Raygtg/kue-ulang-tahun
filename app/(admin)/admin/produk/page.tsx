import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/types/product";
import { deleteProduct } from "@/lib/actions/produk";
import Reveal from "@/components/shop/Reveal";

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default async function ProdukPage() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="p-8">
      <Reveal>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-[var(--font-fraunces)] text-2xl text-[#3B2417]">Produk</h1>
            <p className="text-sm text-[#3B2417]/50 mt-1">Kelola daftar kue yang dijual.</p>
          </div>
          <Link
            href="/admin/produk/baru"
            className="rounded-lg bg-[#D1477A] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98]"
          >
            + Tambah produk
          </Link>
        </div>
      </Reveal>

      {error && (
        <div className="rounded-xl bg-[#FBEAF0] border border-[#F0997B]/40 px-5 py-4 text-sm text-[#993556]">
          Gagal memuat produk: {error.message}
        </div>
      )}

      {!error && products?.length === 0 && (
        <Reveal delay={100}>
          <div className="rounded-2xl border border-dashed border-[#3B2417]/20 bg-white/50 px-6 py-16 text-center">
            <p className="text-[#3B2417]/60 mb-4">Belum ada produk. Yuk tambahin kue pertamamu.</p>
            <Link
              href="/admin/produk/baru"
              className="inline-block rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#A6355F] transition-colors"
            >
              + Tambah produk
            </Link>
          </div>
        </Reveal>
      )}

      {!error && products && products.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {(products as Product[]).map((product, i) => (
            <Reveal key={product.id} delay={(i % 8) * 50}>
              <div className="group rounded-2xl bg-white border border-[#3B2417]/10 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#3B2417]/5">
                <div className="aspect-square bg-[#FBEAF0] overflow-hidden relative">
                  {product.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-[#D1477A]/30 text-sm">
                      Tidak ada gambar
                    </div>
                  )}
                  <span
                    className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      product.is_available
                        ? "bg-[#EAF3DE] text-[#27500A]"
                        : "bg-[#3B2417]/10 text-[#3B2417]/50"
                    }`}
                  >
                    {product.is_available ? "Tersedia" : "Nonaktif"}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-medium text-[#3B2417] truncate">{product.name}</h3>
                  {product.size && (
                    <p className="text-xs text-[#3B2417]/50 mt-0.5">{product.size}</p>
                  )}
                  <p className="mt-2 font-[var(--font-fraunces)] text-lg text-[#D1477A]">
                    {formatRupiah(product.price)}
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <Link
                      href={`/admin/produk/${product.id}`}
                      className="flex-1 text-center rounded-lg border border-[#3B2417]/15 px-3 py-1.5 text-xs font-medium text-[#3B2417] transition-colors hover:bg-[#FBEAF0] hover:border-[#D1477A]/30"
                    >
                      Edit
                    </Link>
                    <form action={deleteProduct.bind(null, product.id)}>
                      <button
                        type="submit"
                        className="rounded-lg border border-transparent px-3 py-1.5 text-xs font-medium text-[#993556]/70 transition-colors hover:bg-[#FBEAF0] hover:border-[#F0997B]/40"
                      >
                        Hapus
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
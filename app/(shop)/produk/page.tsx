import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/types/product";
import ProductCard from "@/components/shop/ProductCard";
import CategoryFilter from "@/components/shop/CategoryFilter";
import Reveal from "@/components/shop/Reveal";
import Counter from "@/components/shop/Counter";

const dotPatternStyle = {
  backgroundImage: "radial-gradient(rgba(59,36,23,0.06) 1px, transparent 1px)",
  backgroundSize: "26px 26px",
};

export default async function ProdukPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const { kategori } = await searchParams;
  const activeCategory = kategori && kategori !== "semua" ? kategori : undefined;

  const supabase = await createClient();

  // ambil daftar kategori yang benar-benar ada di produk yang tersedia
  const { data: allAvailable } = await supabase
    .from("products")
    .select("category")
    .eq("is_available", true);

  const categories = Array.from(
    new Set((allAvailable ?? []).map((p) => p.category).filter(Boolean))
  ) as string[];

  // query produk, filter kategori kalau ada
  let productQuery = supabase
    .from("products")
    .select("*")
    .eq("is_available", true)
    .order("created_at", { ascending: false });

  if (activeCategory) {
    productQuery = productQuery.eq("category", activeCategory);
  }

  const { data: products, error } = await productQuery;
  const count = products?.length ?? 0;

  return (
    <div className="bg-[#FBF1E7] min-h-screen" style={dotPatternStyle}>
      {/* ================= HEADER ================= */}
      <div className="max-w-7xl mx-auto px-6 pt-10">
        <div
          className="relative overflow-hidden rounded-[2rem] px-6 md:px-12 py-12 md:py-16 shadow-xl shadow-[#D1477A]/15"
          style={{ background: "linear-gradient(135deg, #E0578A 0%, #D1477A 55%, #A6355F 100%)" }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.15]"
            style={{ backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)", backgroundSize: "24px 24px" }}
          />
          <div className="pointer-events-none absolute -top-14 -right-10 h-56 w-56 rounded-full bg-white/10 animate-float-slow" />
          <div
            className="pointer-events-none absolute bottom-0 -left-10 h-48 w-48 rounded-full bg-white/10 animate-float-slow"
            style={{ animationDelay: "1.2s" }}
          />

          <Reveal className="relative">
            <p className="text-sm font-medium text-white/80 mb-2">Katalog</p>
            <h1 className="font-[var(--font-fraunces)] text-4xl md:text-5xl text-white mb-3">
              Semua Kue
            </h1>
            <p className="text-white/75 max-w-lg mb-5">
              Pilih kue favoritmu, semua dipanggang dan dihias dengan tangan sesuai pesanan.
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm text-white">
              <Counter target={count} /> produk tersedia
            </span>
          </Reveal>
        </div>
      </div>

      {/* ================= FILTER KATEGORI ================= */}
      {categories.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 pt-8">
          <Suspense fallback={<div className="h-[52px]" />}>
            <CategoryFilter categories={categories} />
          </Suspense>
        </div>
      )}

      {/* ================= GRID PRODUK ================= */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {error && (
          <div className="rounded-xl border border-[#F0997B]/40 bg-[#FBEAF0] px-5 py-4 text-sm text-[#993556]">
            Gagal memuat produk: {error.message}
          </div>
        )}

        {!error && count === 0 && (
          <Reveal>
            <div className="rounded-2xl border border-dashed border-[#3B2417]/20 py-20 text-center">
              <div className="mx-auto mb-4 h-14 w-14 rounded-full bg-[#FBEAF0] flex items-center justify-center animate-float-slow">
                <span className="h-3 w-3 rounded-full bg-[#D1477A]" />
              </div>
              <p className="text-[#3B2417]/50">
                {activeCategory
                  ? "Belum ada produk di kategori ini."
                  : "Belum ada produk tersedia saat ini."}
              </p>
            </div>
          </Reveal>
        )}

        {!error && products && products.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {(products as Product[]).map((product, i) => (
              <Reveal key={product.id} delay={(i % 8) * 60}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
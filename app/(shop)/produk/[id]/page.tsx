import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/types/product";
import ProductCard from "@/components/shop/ProductCard";
import AddToCartButton from "@/components/shop/AddToCartButton";
import Reveal from "@/components/shop/Reveal";

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

const dotPatternStyle = {
  backgroundImage: "radial-gradient(rgba(59,36,23,0.06) 1px, transparent 1px)",
  backgroundSize: "26px 26px",
};

type ProdukDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProdukDetailPage({ params }: ProdukDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) {
    notFound();
  }

  const { data: related } = await supabase
    .from("products")
    .select("*")
    .eq("is_available", true)
    .neq("id", id)
    .limit(4);

  const p = product as Product;

  return (
    <div className="bg-[#FBF1E7] min-h-screen" style={dotPatternStyle}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <Link
          href="/produk"
          className="group inline-flex items-center gap-1.5 text-sm text-[#3B2417]/50 hover:text-[#D1477A] transition-colors"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
          Kembali ke katalog
        </Link>

        <div className="mt-6 grid md:grid-cols-2 gap-10 lg:gap-16">
          <Reveal>
            <div className="relative aspect-square rounded-2xl bg-[#FBEAF0] overflow-hidden shadow-xl shadow-[#3B2417]/10">
              {p.image_url ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] animate-shine" />
                </>
              ) : (
                <div className="h-full w-full flex items-center justify-center text-[#D1477A]/30 text-sm">
                  Tidak ada gambar
                </div>
              )}

              {p.size && (
                <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-medium text-[#D1477A] shadow animate-badge-pop">
                  {p.size}
                </span>
              )}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="font-[var(--font-fraunces)] text-3xl md:text-4xl text-[#3B2417] mb-4">
              {p.name}
            </h1>

            <p className="font-[var(--font-fraunces)] text-3xl text-[#D1477A] mb-6 animate-price-in">
              {formatRupiah(p.price)}
            </p>

            {p.description && (
              <p className="text-[#3B2417]/70 leading-relaxed mb-8 whitespace-pre-line">
                {p.description}
              </p>
            )}

            <AddToCartButton product={p} />

            {!p.is_available && (
              <p className="mt-3 text-sm text-[#993556]">
                Produk ini sedang tidak tersedia untuk dipesan.
              </p>
            )}
          </Reveal>
        </div>

        {related && related.length > 0 && (
          <div className="mt-24">
            <Reveal>
              <h2 className="font-[var(--font-fraunces)] text-2xl text-[#3B2417] mb-6">
                Kue lainnya
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {(related as Product[]).map((item, i) => (
                <Reveal key={item.id} delay={i * 60}>
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
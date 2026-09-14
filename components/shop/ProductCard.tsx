import Link from "next/link";
import type { Product } from "@/lib/types/product";

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produk/${product.id}`}
      className="group block rounded-2xl bg-white border border-[#3B2417]/10 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#3B2417]/5"
    >
      <div className="aspect-square bg-[#FBEAF0] overflow-hidden">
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
      </div>
      <div className="p-4">
        <h3 className="font-medium text-[#3B2417] truncate">{product.name}</h3>
        {product.size && (
          <p className="text-xs text-[#3B2417]/50 mt-0.5">{product.size}</p>
        )}
        <p className="mt-2 font-[var(--font-fraunces)] text-lg text-[#D1477A]">
          {formatRupiah(product.price)}
        </p>
      </div>
    </Link>
  );
}
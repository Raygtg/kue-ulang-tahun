"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// Kalau kolom `category` di database kamu isinya salah satu dari value di kiri,
// label di kanan ini yang bakal ditampilkan di UI. Kategori yang tidak ada di
// mapping ini akan tetap muncul, cuma label-nya di-generate otomatis dari value-nya.
const CATEGORY_LABELS: Record<string, string> = {
  "ulang-tahun": "Ulang Tahun",
  "pernikahan": "Pernikahan",
  "karakter-anak": "Karakter & Anak",
  "polos-minimalis": "Polos & Minimalis",
  "coklat": "Coklat",
  "buah-segar": "Buah Segar",
  "mini-cupcake": "Mini & Cupcake",
  "korporat": "Korporat & Acara",
};

function getLabel(value: string) {
  if (value === "semua") return "Semua";
  return (
    CATEGORY_LABELS[value] ??
    value.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

export default function CategoryFilter({ categories }: { categories: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("kategori") ?? "semua";

  const items = ["semua", ...categories];

  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  function measure() {
    const btn = btnRefs.current[active];
    const container = containerRef.current;
    if (btn && container) {
      const btnRect = btn.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      setIndicator({
        left: btnRect.left - containerRect.left + container.scrollLeft,
        width: btnRect.width,
        ready: true,
      });
    }
  }

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, categories]);

  function handleClick(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "semua") {
      params.delete("kategori");
    } else {
      params.set("kategori", value);
    }
    const query = params.toString();
    router.push(`/produk${query ? `?${query}` : ""}`, { scroll: false });
  }

  return (
    <div
      ref={containerRef}
      className="relative inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-[#3B2417]/10 bg-white p-1.5 shadow-sm scrollbar-hide"
    >
      {indicator.ready && (
        <div
          className="absolute top-1.5 h-[calc(100%-0.75rem)] rounded-full shadow-md shadow-[#D1477A]/25 transition-all duration-300 ease-out"
          style={{
            left: indicator.left,
            width: indicator.width,
            background: "linear-gradient(135deg, #E0578A 0%, #D1477A 60%, #A6355F 100%)",
          }}
        />
      )}
      {items.map((value) => {
        const isActive = active === value;
        return (
          <button
            key={value}
            ref={(el) => {
              btnRefs.current[value] = el;
            }}
            onClick={() => handleClick(value)}
            className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
              isActive ? "text-white" : "text-[#3B2417]/60 hover:text-[#D1477A]"
            }`}
          >
            {getLabel(value)}
          </button>
        );
      })}
    </div>
  );
}
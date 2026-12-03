"use client";

import { useRef, useState } from "react";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/lib/types/product";

const burstColors = ["#D1477A", "#E8A33D", "#8B9A7A", "#FBEAF0"];

function spawnBurst(originEl: HTMLElement) {
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI * 2 * i) / 10;
    const distance = 50 + (i % 3) * 16;
    const size = 6 + (i % 3) * 2;
    const piece = document.createElement("span");
    Object.assign(piece.style, {
      position: "fixed",
      left: `${cx}px`,
      top: `${cy}px`,
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: i % 2 === 0 ? "9999px" : "2px",
      background: burstColors[i % burstColors.length],
      zIndex: "9998",
      pointerEvents: "none",
      transition: "transform 0.55s cubic-bezier(0.2,0.7,0.3,1), opacity 0.55s ease-out",
      transform: "translate(-50%, -50%) scale(1)",
      opacity: "1",
    });
    document.body.appendChild(piece);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance - 10;
        piece.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.3) rotate(180deg)`;
        piece.style.opacity = "0";
      });
    });

    setTimeout(() => piece.remove(), 600);
  }
}

function flyToCart(startEl: HTMLElement) {
  const target = document.getElementById("cart-badge");
  if (!target) return;

  const startRect = startEl.getBoundingClientRect();
  const endRect = target.getBoundingClientRect();
  const startCx = startRect.left + startRect.width / 2;
  const startCy = startRect.top + startRect.height / 2;
  const endCx = endRect.left + endRect.width / 2;
  const endCy = endRect.top + endRect.height / 2;

  for (let i = 0; i < 3; i++) {
    const dot = document.createElement("div");
    const size = 14 - i * 2;
    Object.assign(dot.style, {
      position: "fixed",
      left: `${startCx - size / 2 + i * 6}px`,
      top: `${startCy - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: "9999px",
      background: i === 0 ? "#D1477A" : i === 1 ? "#E8A33D" : "#FBEAF0",
      boxShadow: "0 4px 12px rgba(209,71,122,0.5)",
      zIndex: "9999",
      pointerEvents: "none",
      transition: `transform ${0.55 + i * 0.08}s cubic-bezier(0.3,0,0.4,1) ${i * 0.06}s, opacity ${0.55 + i * 0.08}s ease-in ${i * 0.06}s`,
    });
    document.body.appendChild(dot);

    const dx = endCx - startCx;
    const dy = endCy - startCy;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        dot.style.transform = `translate(${dx}px, ${dy}px) scale(0.2)`;
        dot.style.opacity = "0.15";
      });
    });

    setTimeout(() => dot.remove(), 900 + i * 80);
  }
}

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [burstQty, setBurstQty] = useState<number | null>(null);
  const [showToast, setShowToast] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function handleAdd() {
    addItem(
      {
        product_id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
        size: product.size,
      },
      qty
    );

    if (buttonRef.current) {
      spawnBurst(buttonRef.current);
      flyToCart(buttonRef.current);
    }

    setBurstQty(qty);
    setAdded(true);
    setShowToast(true);
    setQty(1);

    setTimeout(() => setBurstQty(null), 900);
    setTimeout(() => setAdded(false), 1800);
    setTimeout(() => setShowToast(false), 2800);
  }

  return (
    <>
      {/* ================= TOAST ================= */}
      <div
        className={`fixed top-24 right-6 z-[9999] transition-all duration-400 ease-out ${
          showToast ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-3 rounded-2xl bg-white shadow-2xl shadow-[#3B2417]/15 border border-[#3B2417]/10 pl-3 pr-5 py-3 max-w-xs">
          <div className="h-12 w-12 rounded-xl overflow-hidden bg-[#FBEAF0] shrink-0">
            {product.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D1477A]" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-medium text-[#5F6E52]">
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <path d="M4 10.5l4 4 8-9" stroke="#5F6E52" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Ditambahkan ke keranjang
            </p>
            <p className="text-sm font-medium text-[#3B2417] truncate">{product.name}</p>
          </div>
        </div>
      </div>

      {/* ================= TOMBOL ================= */}
      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-lg border border-[#3B2417]/15 overflow-hidden">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-11 w-10 flex items-center justify-center text-[#3B2417] hover:bg-[#FBEAF0] transition-colors"
          >
            −
          </button>
          <span className="w-10 text-center text-sm font-medium text-[#3B2417]">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            className="h-11 w-10 flex items-center justify-center text-[#3B2417] hover:bg-[#FBEAF0] transition-colors"
          >
            +
          </button>
        </div>

        <div className="relative flex-1">
          {burstQty !== null && (
            <span
              key={Date.now()}
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 text-sm font-semibold text-[#D1477A] animate-float-up"
            >
              +{burstQty}
            </span>
          )}

          <button
            ref={buttonRef}
            type="button"
            onClick={handleAdd}
            disabled={!product.is_available}
            className={`relative w-full h-11 rounded-lg px-6 text-sm font-medium text-white overflow-hidden transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none ${
              added ? "bg-[#5F6E52] animate-cart-pop" : "bg-[#D1477A] hover:bg-[#A6355F] active:scale-[0.97]"
            }`}
          >
            {added && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-white/70 animate-ping" />
              </span>
            )}
            <span className="relative inline-flex items-center gap-1.5">
              {!product.is_available ? (
                "Stok tidak tersedia"
              ) : added ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10.5l4 4 8-9" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Ditambahkan
                </>
              ) : (
                "Tambah ke keranjang"
              )}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
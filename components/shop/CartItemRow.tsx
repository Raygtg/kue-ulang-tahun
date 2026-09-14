"use client";

import { useState } from "react";

type CartLineItem = {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  size?: string | null;
  image_url?: string | null;
};

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

type Props = {
  item: CartLineItem;
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
};

export default function CartItemRow({ item, onUpdateQuantity, onRemove }: Props) {
  const [removing, setRemoving] = useState(false);

  function handleRemove() {
    setRemoving(true);
    setTimeout(() => onRemove(item.product_id), 200);
  }

  return (
    <div
      className={`flex items-center gap-4 rounded-xl bg-white border border-[#3B2417]/10 p-4 transition-all duration-200 hover:shadow-md hover:shadow-[#D1477A]/10 hover:border-[#D1477A]/20 ${
        removing ? "opacity-0 scale-95 -translate-x-2" : "opacity-100 scale-100"
      }`}
    >
      <div className="h-16 w-16 shrink-0 rounded-lg bg-[#FBEAF0] overflow-hidden">
        {item.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image_url} alt={item.name} className="h-full w-full object-cover" />
        ) : null}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium text-[#3B2417] truncate">{item.name}</p>
        {item.size && <p className="text-xs text-[#3B2417]/50">{item.size}</p>}
        <p className="text-sm text-[#D1477A] mt-1">{formatRupiah(item.price)}</p>
      </div>

      <div className="flex items-center rounded-lg border border-[#3B2417]/15 overflow-hidden shrink-0">
        <button
          type="button"
          disabled={item.quantity <= 1}
          onClick={() => onUpdateQuantity(item.product_id, item.quantity - 1)}
          className="h-8 w-8 flex items-center justify-center text-[#3B2417] hover:bg-[#FBEAF0] transition-colors disabled:opacity-30 disabled:hover:bg-white"
        >
          −
        </button>
        <span key={item.quantity} className="w-8 text-center text-sm cart-pop">
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.product_id, item.quantity + 1)}
          className="h-8 w-8 flex items-center justify-center text-[#3B2417] hover:bg-[#FBEAF0] transition-colors"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={handleRemove}
        className="shrink-0 text-xs text-[#3B2417]/40 hover:text-[#993556] transition-colors"
      >
        Hapus
      </button>
    </div>
  );
}
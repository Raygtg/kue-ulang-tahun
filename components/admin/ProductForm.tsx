"use client";

import { useActionState, useState } from "react";
import type { Product } from "@/lib/types/product";
import type { ActionState } from "@/lib/actions/produk";

type ProductFormProps = {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  initialData?: Product | null;
  submitLabel: string;
};

const initialState: ActionState = { error: null };

const inputClass =
  "w-full rounded-lg border border-[#3B2417]/15 bg-white px-4 py-2.5 text-sm text-[#3B2417] placeholder:text-[#3B2417]/35 outline-none transition-all duration-200 focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10";
const labelClass = "block text-sm font-medium text-[#3B2417] mb-1.5";

export default function ProductForm({ action, initialData, submitLabel }: ProductFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [imagePreview, setImagePreview] = useState(initialData?.image_url ?? "");

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      {state.error && (
        <div className="rounded-lg bg-[#FBEAF0] border border-[#F0997B]/40 px-4 py-3 text-sm text-[#993556]">
          {state.error}
        </div>
      )}

      <div>
        <label htmlFor="name" className={labelClass}>Nama produk</label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={initialData?.name}
          placeholder="Contoh: Red Velvet Deluxe"
          className={inputClass}
          required
        />
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>Deskripsi</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={initialData?.description ?? ""}
          placeholder="Ceritakan tentang kue ini, rasa, bahan, dsb."
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="price" className={labelClass}>Harga (Rp)</label>
          <input
            id="price"
            name="price"
            type="number"
            min={0}
            step={1000}
            defaultValue={initialData?.price}
            placeholder="150000"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label htmlFor="size" className={labelClass}>Ukuran</label>
          <input
            id="size"
            name="size"
            type="text"
            defaultValue={initialData?.size ?? ""}
            placeholder="Contoh: 18cm / 8 potong"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="image_url" className={labelClass}>URL gambar</label>
        <input
          id="image_url"
          name="image_url"
          type="url"
          defaultValue={initialData?.image_url ?? ""}
          onChange={(e) => setImagePreview(e.target.value)}
          placeholder="https://..."
          className={inputClass}
        />
        {imagePreview && (
          <div className="mt-3 h-32 w-32 rounded-lg overflow-hidden bg-[#FBEAF0] border border-[#3B2417]/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt="Preview"
              className="h-full w-full object-cover"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        )}
      </div>

      <label
        htmlFor="is_available"
        className="flex items-center gap-3 rounded-lg border border-[#3B2417]/15 px-4 py-3 cursor-pointer transition-colors hover:bg-[#FBEAF0]"
      >
        <input
          id="is_available"
          name="is_available"
          type="checkbox"
          defaultChecked={initialData?.is_available ?? true}
          className="h-4 w-4 rounded border-[#3B2417]/30 text-[#D1477A] focus:ring-[#D1477A]"
        />
        <span className="text-sm text-[#3B2417]">Produk tersedia untuk dipesan</span>
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98] disabled:opacity-60"
      >
        {isPending ? "Menyimpan..." : submitLabel}
      </button>
    </form>
  );
}
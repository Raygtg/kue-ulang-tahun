"use client";

import { useActionState, useState } from "react";
import { cancelOrder, type CancelOrderState } from "@/lib/actions/pesanan-customers";

const initialState: CancelOrderState = { error: null };

export default function CancelOrderButton({ orderId }: { orderId: string }) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, isPending] = useActionState(cancelOrder, initialState);

  if (state.success) {
    return <p className="text-sm text-[#3B2417]/50 text-center">Pesanan sudah dibatalkan.</p>;
  }

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="w-full text-center text-sm font-medium text-[#993556]/70 hover:text-[#993556] transition-colors"
      >
        Batalkan pesanan
      </button>
    );
  }

  return (
    <form
      action={formAction}
      className="rounded-lg border border-[#F0997B]/40 bg-[#FBEAF0] p-4 text-center"
    >
      <input type="hidden" name="order_id" value={orderId} />
      <p className="text-sm text-[#993556] mb-3">Yakin mau batalkan pesanan ini?</p>
      {state.error && <p className="text-xs text-[#993556] mb-2">{state.error}</p>}
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="rounded-lg border border-[#3B2417]/15 px-4 py-2 text-xs font-medium text-[#3B2417] hover:bg-white transition-colors"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-[#993556] px-4 py-2 text-xs font-medium text-white hover:bg-[#7a2a44] transition-colors disabled:opacity-60"
        >
          {isPending ? "Memproses..." : "Ya, batalkan"}
        </button>
      </div>
    </form>
  );
}
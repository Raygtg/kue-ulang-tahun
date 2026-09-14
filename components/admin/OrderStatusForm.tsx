"use client";

import { useActionState } from "react";
import { updateOrderStatus, type PesananActionState } from "@/lib/actions/pesanan";
import { ORDER_STATUS_LABEL, ORDER_STATUS_OPTIONS, type OrderStatus } from "@/lib/types/order";

type OrderStatusFormProps = {
  orderId: string;
  currentStatus: OrderStatus;
};

const initialState: PesananActionState = { error: null };

export default function OrderStatusForm({ orderId, currentStatus }: OrderStatusFormProps) {
  const updateStatusWithId = updateOrderStatus.bind(null, orderId);
  const [state, formAction, isPending] = useActionState(updateStatusWithId, initialState);

  return (
    <form action={formAction} className="flex items-center gap-3">
      <select
        name="status"
        defaultValue={currentStatus}
        className="rounded-lg border border-[#3B2417]/15 bg-white px-4 py-2.5 text-sm text-[#3B2417] outline-none transition-all duration-200 focus:border-[#D1477A] focus:ring-4 focus:ring-[#D1477A]/10"
      >
        {ORDER_STATUS_OPTIONS.map((status) => (
          <option key={status} value={status}>
            {ORDER_STATUS_LABEL[status]}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98] disabled:opacity-60"
      >
        {isPending ? "Menyimpan..." : "Update status"}
      </button>
      {state.error && <span className="text-sm text-[#993556]">{state.error}</span>}
    </form>
  );
}
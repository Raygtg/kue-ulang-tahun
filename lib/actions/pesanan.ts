"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { ORDER_STATUS_OPTIONS, type OrderStatus } from "@/lib/types/order";

export type PesananActionState = {
  error: string | null;
};

export async function updateOrderStatus(
  orderId: string,
  _prevState: PesananActionState,
  formData: FormData
): Promise<PesananActionState> {
  const status = String(formData.get("status") ?? "") as OrderStatus;

  if (!ORDER_STATUS_OPTIONS.includes(status)) {
    return { error: "Status tidak valid." };
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", orderId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/pesanan");
  revalidatePath(`/admin/pesanan/${orderId}`);

  return { error: null };
}

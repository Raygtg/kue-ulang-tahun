"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type CancelOrderState = { error: string | null; success?: boolean };

export async function cancelOrder(
  _prev: CancelOrderState,
  formData: FormData
): Promise<CancelOrderState> {
  const orderId = String(formData.get("order_id") ?? "");
  if (!orderId) return { error: "Pesanan tidak ditemukan." };

  const supabase = await createClient();
  const { error } = await supabase.rpc("cancel_own_order", { target_order_id: orderId });

  if (error) return { error: error.message };

  revalidatePath(`/pesanan/${orderId}`);
  revalidatePath("/pesanan");
  return { error: null, success: true };
}
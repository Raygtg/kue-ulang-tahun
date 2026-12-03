"use server";

import { createClient } from "@/lib/supabase/server";

export type CheckoutItem = {
  product_id: string;
  quantity: number;
  price: number;
};

export type CheckoutPayload = {
  customer_name: string;
  customer_phone: string;
  pickup_date: string;
  custom_note: string;
  items: CheckoutItem[];
};

export type CheckoutResult = { error: string | null; orderId?: string };

export async function createOrder(payload: CheckoutPayload): Promise<CheckoutResult> {
  if (!payload.items.length) {
    return { error: "Keranjang kamu masih kosong." };
  }
  if (!payload.customer_name.trim() || !payload.customer_phone.trim() || !payload.pickup_date) {
    return { error: "Lengkapi dulu data pemesanan (nama, telepon, tanggal ambil)." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Kamu harus login dulu untuk membuat pesanan." };
  }

  const total_amount = payload.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      customer_name: payload.customer_name.trim(),
      customer_phone: payload.customer_phone.trim(),
      pickup_date: payload.pickup_date,
      custom_note: payload.custom_note.trim() || null,
      status: "pending",
      total_amount,
    })
    .select()
    .single();

  if (error || !order) {
    return { error: error?.message ?? "Gagal membuat pesanan, coba lagi." };
  }

  const itemsToInsert = payload.items.map((i) => ({
    order_id: order.id,
    product_id: i.product_id,
    quantity: i.quantity,
    price: i.price,
  }));

  const { error: itemsError } = await supabase.from("order_items").insert(itemsToInsert);

  if (itemsError) {
    return { error: itemsError.message };
  }

  return { error: null, orderId: order.id };
}
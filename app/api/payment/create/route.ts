import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { createSnapTransaction } from "@/lib/midtrans";

export async function POST(request: NextRequest) {
  const { order_id } = await request.json();

  if (!order_id) {
    return NextResponse.json({ error: "order_id wajib diisi." }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Kamu harus login." }, { status: 401 });
  }

  const service = createServiceClient();

  const { data: order, error: orderError } = await service
    .from("orders")
    .select("*")
    .eq("id", order_id)
    .single();

  if (orderError || !order) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  const { data: profile } = await service
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const isOwner = order.user_id === user.id;
  const isAdmin = profile?.role === "admin";

  if (!isOwner && !isAdmin) {
    return NextResponse.json({ error: "Kamu tidak punya akses ke pesanan ini." }, { status: 403 });
  }

  const { data: items } = await service
    .from("order_items")
    .select("*, products(name)")
    .eq("order_id", order_id);

  const item_details = (items ?? []).map((i) => ({
    id: i.product_id,
    price: i.price,
    quantity: i.quantity,
    name: String((i as { products?: { name: string } }).products?.name ?? "Produk").slice(0, 50),
  }));

  // order_id Midtrans harus unik selamanya, jadi bukan langsung pakai id order kita
  // (biar bisa retry pembayaran tanpa bentrok "order_id already used")
  const midtransOrderId = `${order.id}-${Date.now()}`;

  try {
    const snap = await createSnapTransaction({
      transaction_details: {
        order_id: midtransOrderId,
        gross_amount: order.total_amount,
      },
      item_details,
      customer_details: {
        first_name: order.customer_name,
        phone: order.customer_phone,
      },
    });

    const { data: existingPayment } = await service
      .from("payments")
      .select("id")
      .eq("order_id", order.id)
      .maybeSingle();

    if (existingPayment) {
      await service
        .from("payments")
        .update({ status: "pending", amount: order.total_amount, gateway_ref_id: midtransOrderId })
        .eq("id", existingPayment.id);
    } else {
      await service.from("payments").insert({
        order_id: order.id,
        status: "pending",
        amount: order.total_amount,
        gateway_ref_id: midtransOrderId,
      });
    }

    return NextResponse.json({ token: snap.token, redirect_url: snap.redirect_url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal membuat transaksi.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createServiceClient } from "@/lib/supabase/service";

function mapStatus(transactionStatus: string, fraudStatus?: string) {
  if (transactionStatus === "capture") {
    return fraudStatus === "challenge" ? "pending" : "paid";
  }
  if (transactionStatus === "settlement") return "paid";
  if (transactionStatus === "pending") return "pending";
  if (transactionStatus === "deny" || transactionStatus === "cancel") return "failed";
  if (transactionStatus === "expire") return "expired";
  return "pending";
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const {
    order_id: midtransOrderId,
    status_code,
    gross_amount,
    signature_key,
    transaction_status,
    fraud_status,
    payment_type,
  } = body;

  const serverKey = process.env.MIDTRANS_SERVER_KEY!;
  const expectedSignature = crypto
    .createHash("sha512")
    .update(`${midtransOrderId}${status_code}${gross_amount}${serverKey}`)
    .digest("hex");

  if (expectedSignature !== signature_key) {
    return NextResponse.json({ error: "Signature tidak valid." }, { status: 403 });
  }

  const service = createServiceClient();

  // Cari order internal kita lewat gateway_ref_id (bukan langsung order_id,
  // karena order_id yang dikirim ke Midtrans sudah ditambah suffix timestamp)
  const { data: payment } = await service
    .from("payments")
    .select("id, order_id")
    .eq("gateway_ref_id", midtransOrderId)
    .maybeSingle();

  if (!payment) {
    return NextResponse.json({ error: "Payment tidak ditemukan." }, { status: 404 });
  }

  const status = mapStatus(transaction_status, fraud_status);

  await service
    .from("payments")
    .update({
      status,
      method: payment_type ?? null,
      paid_at: status === "paid" ? new Date().toISOString() : null,
    })
    .eq("id", payment.id);

  if (status === "paid") {
    await service.from("orders").update({ status: "diproses" }).eq("id", payment.order_id);
  } else if (status === "expired" || status === "failed") {
    await service.from("orders").update({ status: "dibatalkan" }).eq("id", payment.order_id);
  }

  return NextResponse.json({ received: true });
}
const SNAP_BASE_URL =
  process.env.MIDTRANS_IS_PRODUCTION === "true"
    ? "https://app.midtrans.com/snap/v1/transactions"
    : "https://app.sandbox.midtrans.com/snap/v1/transactions";

export async function createSnapTransaction(payload: Record<string, unknown>) {
  const serverKey = process.env.MIDTRANS_SERVER_KEY!;
  const authHeader = "Basic " + Buffer.from(`${serverKey}:`).toString("base64");

  const res = await fetch(SNAP_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: authHeader,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error_messages?.join(", ") ?? "Gagal membuat transaksi Midtrans.");
  }

  return data as { token: string; redirect_url: string };
}
"use client";

import { useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        options: {
          onSuccess?: () => void;
          onPending?: () => void;
          onError?: () => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

export default function PayButton({ orderId }: { orderId: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePay() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: orderId }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Gagal memulai pembayaran.");

      window.snap?.pay(data.token, {
        onSuccess: () => window.location.reload(),
        onPending: () => window.location.reload(),
        onError: () => setError("Pembayaran gagal, coba lagi."),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Script
        src="https://app.sandbox.midtrans.com/snap/snap.js"
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
        strategy="afterInteractive"
      />
      <button
        type="button"
        onClick={handlePay}
        disabled={loading}
        className="w-full rounded-lg bg-[#D1477A] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#A6355F] active:scale-[0.98] disabled:opacity-60"
      >
        {loading ? "Memproses..." : "Bayar Sekarang"}
      </button>
      {error && <p className="mt-2 text-sm text-[#993556]">{error}</p>}
    </>
  );
}
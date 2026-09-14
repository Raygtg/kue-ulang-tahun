export type OrderStatus = "pending" | "diproses" | "selesai" | "dibatalkan";

export type PaymentStatus = "pending" | "paid" | "failed" | "expired";

export type Order = {
  id: string;
  user_id: string | null;
  customer_name: string;
  customer_phone: string;
  pickup_date: string;
  custom_note: string | null;
  status: OrderStatus;
  total_amount: number;
  created_at: string | null;
};

export type OrderItem = {
  id: string;
  order_id: string | null;
  product_id: string | null;
  quantity: number;
  price: number;
  // Hasil join manual ke tabel products, dipakai untuk tampilkan nama produk
  product_name?: string | null;
};

export type Payment = {
  id: string;
  order_id: string | null;
  method: string | null;
  gateway_ref_id: string | null;
  status: PaymentStatus;
  amount: number;
  paid_at: string | null;
  created_at: string | null;
};

export type OrderWithDetails = Order & {
  order_items: OrderItem[];
  payment: Payment | null;
};

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "Menunggu konfirmasi",
  diproses: "Diproses",
  selesai: "Selesai",
  dibatalkan: "Dibatalkan",
};

export const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "diproses",
  "selesai",
  "dibatalkan",
];

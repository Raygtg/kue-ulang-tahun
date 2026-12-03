-- ============================================================
-- Aktifkan RLS (aman kalau dijalankan ulang, tidak error meski
-- RLS sudah aktif sebelumnya)
-- ============================================================
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;

-- ============================================================
-- Helper: cek apakah user yang sedang login adalah admin
-- (baca dari tabel profiles yang sudah kita buat sebelumnya)
-- ============================================================
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ============================================================
-- ORDERS
-- ============================================================
drop policy if exists "orders: admin bisa lihat semua" on public.orders;
create policy "orders: admin bisa lihat semua"
  on public.orders for select
  using (public.is_admin());

drop policy if exists "orders: admin bisa update semua" on public.orders;
create policy "orders: admin bisa update semua"
  on public.orders for update
  using (public.is_admin());

drop policy if exists "orders: customer bisa lihat pesanan sendiri" on public.orders;
create policy "orders: customer bisa lihat pesanan sendiri"
  on public.orders for select
  using (auth.uid() = user_id);

drop policy if exists "orders: customer bisa bikin pesanan sendiri" on public.orders;
create policy "orders: customer bisa bikin pesanan sendiri"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- ============================================================
-- ORDER_ITEMS (akses ditentukan lewat order induknya)
-- ============================================================
drop policy if exists "order_items: admin bisa lihat semua" on public.order_items;
create policy "order_items: admin bisa lihat semua"
  on public.order_items for select
  using (public.is_admin());

drop policy if exists "order_items: customer bisa lihat item pesanan sendiri" on public.order_items;
create policy "order_items: customer bisa lihat item pesanan sendiri"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

drop policy if exists "order_items: customer bisa insert item pesanan sendiri" on public.order_items;
create policy "order_items: customer bisa insert item pesanan sendiri"
  on public.order_items for insert
  with check (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

-- ============================================================
-- PAYMENTS
-- ============================================================
drop policy if exists "payments: admin bisa lihat semua" on public.payments;
create policy "payments: admin bisa lihat semua"
  on public.payments for select
  using (public.is_admin());

drop policy if exists "payments: customer bisa lihat payment pesanan sendiri" on public.payments;
create policy "payments: customer bisa lihat payment pesanan sendiri"
  on public.payments for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = payments.order_id
      and orders.user_id = auth.uid()
    )
  );

-- Catatan: insert/update ke payments nanti dilakukan lewat webhook
-- Midtrans yang jalan di server pakai service_role key (bukan anon key),
-- jadi policy insert/update untuk payments belum dibuat di sini -
-- kita atur pas bagian integrasi Midtrans dikerjakan.

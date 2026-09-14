import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * PERINGATAN: client ini bypass semua RLS policy.
 * Cuma dipakai di server route (app/api/*), JANGAN PERNAH diimpor
 * ke komponen client atau dikirim ke browser.
 */
export function createServiceClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
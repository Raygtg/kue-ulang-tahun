"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type AdminActionState = { error: string | null; success?: boolean };

export async function promoteToAdmin(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { error: "Email wajib diisi." };

  const supabase = await createClient();
  const { error } = await supabase.rpc("promote_to_admin", { target_email: email });

  if (error) return { error: error.message };

  revalidatePath("/admin/tim");
  return { error: null, success: true };
}

export async function demoteAdmin(targetId: string) {
  const supabase = await createClient();
  const { error } = await supabase.rpc("demote_admin", { target_id: targetId });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/tim");
}
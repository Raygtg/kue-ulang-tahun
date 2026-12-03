"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ProfileState = {
  error: string | null;
  success?: boolean;
};

export async function updateProfile(
  _prevState: ProfileState,
  formData: FormData
): Promise<ProfileState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (!name) {
    return { error: "Nama wajib diisi." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Sesi kamu berakhir, silakan login ulang." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: name, phone })
    .eq("id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/profil");
  return { error: null, success: true };
}

export async function uploadAvatar(
  formData: FormData
): Promise<{ error: string | null; avatarUrl?: string }> {
  const file = formData.get("avatar") as File | null;

  if (!file || file.size === 0) {
    return { error: "Pilih file gambar dulu." };
  }
  if (!file.type.startsWith("image/")) {
    return { error: "File harus berupa gambar." };
  }
  if (file.size > 2 * 1024 * 1024) {
    return { error: "Ukuran gambar maksimal 2MB." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Sesi kamu berakhir, silakan login ulang." };
  }

  const ext = file.name.split(".").pop() || "jpg";
  const path = `${user.id}/avatar.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(path, file, { upsert: true, cacheControl: "3600" });

  if (uploadError) {
    return { error: uploadError.message };
  }

  const { data: publicUrlData } = supabase.storage.from("avatars").getPublicUrl(path);
  // tambahin query string biar browser nggak nampilin gambar lama dari cache
  const avatarUrl = `${publicUrlData.publicUrl}?t=${Date.now()}`;

  const { error: dbError } = await supabase
    .from("profiles")
    .update({ avatar_url: avatarUrl })
    .eq("id", user.id);

  if (dbError) {
    return { error: dbError.message };
  }

  revalidatePath("/profil");
  return { error: null, avatarUrl };
}
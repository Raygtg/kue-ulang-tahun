"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ActionState = {
  error: string | null;
};

function parseFormData(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priceRaw = String(formData.get("price") ?? "");
  const size = String(formData.get("size") ?? "").trim();
  const image_url = String(formData.get("image_url") ?? "").trim();
  const is_available = formData.get("is_available") === "on";

  const price = Number(priceRaw);

  return { name, description, price, size, image_url, is_available };
}

export async function createProduct(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const values = parseFormData(formData);

  if (!values.name) {
    return { error: "Nama produk wajib diisi." };
  }
  if (!values.price || values.price <= 0) {
    return { error: "Harga harus lebih dari 0." };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("products").insert({
    name: values.name,
    description: values.description || null,
    price: values.price,
    size: values.size || null,
    image_url: values.image_url || null,
    is_available: values.is_available,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/produk");
  redirect("/admin/produk");
}

export async function updateProduct(
  id: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const values = parseFormData(formData);

  if (!values.name) {
    return { error: "Nama produk wajib diisi." };
  }
  if (!values.price || values.price <= 0) {
    return { error: "Harga harus lebih dari 0." };
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("products")
    .update({
      name: values.name,
      description: values.description || null,
      price: values.price,
      size: values.size || null,
      image_url: values.image_url || null,
      is_available: values.is_available,
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/produk");
  redirect("/admin/produk");
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/produk");
}
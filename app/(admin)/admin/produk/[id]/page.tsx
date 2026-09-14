import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProductForm from "@/components/admin/ProductForm";
import { updateProduct } from "@/lib/actions/produk";
import type { Product } from "@/lib/types/product";

type EditProdukPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProdukPage({ params }: EditProdukPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) {
    notFound();
  }

  const updateWithId = updateProduct.bind(null, id);

  return (
    <div className="p-8">
      <h1 className="font-[var(--font-fraunces)] text-2xl text-[#3B2417] mb-1">Edit produk</h1>
      <p className="text-sm text-[#3B2417]/50 mb-8">Perbarui detail kue ini.</p>
      <ProductForm action={updateWithId} initialData={product as Product} submitLabel="Simpan perubahan" />
    </div>
  );
}
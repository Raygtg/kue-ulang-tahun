import ProductForm from "@/components/admin/ProductForm";
import { createProduct } from "@/lib/actions/produk";

export default function ProdukBaruPage() {
  return (
    <div className="p-8">
      <h1 className="font-[var(--font-fraunces)] text-2xl text-[#3B2417] mb-1">Tambah produk</h1>
      <p className="text-sm text-[#3B2417]/50 mb-8">Isi detail kue baru yang mau dijual.</p>
      <ProductForm action={createProduct} submitLabel="Simpan produk" />
    </div>
  );
}
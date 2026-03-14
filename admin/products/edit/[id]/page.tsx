import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/supabaseClient";
import { updateProductAction } from "@/admin/products/actions";

type AdminEditProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminEditProductPage({ params }: AdminEditProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-brand-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-xl border border-brand-200 bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-brand-900">Edit Product</h1>
          <Link href="/admin/products" className="text-sm font-semibold text-brand-700 underline">
            Back to list
          </Link>
        </div>
        <p className="mt-2 text-sm text-brand-600">Editing product ID: {id}</p>
        <form action={updateProductAction} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input type="hidden" name="id" value={product.id} />
          <input name="name" className="rounded-md border border-brand-300 px-3 py-2" defaultValue={product.name} required />
          <input name="category" className="rounded-md border border-brand-300 px-3 py-2" defaultValue={product.category} required />
          <input
            name="price"
            className="rounded-md border border-brand-300 px-3 py-2"
            defaultValue={product.price}
            type="number"
            min="0"
            step="0.01"
            required
          />
          <input name="stock" className="rounded-md border border-brand-300 px-3 py-2" defaultValue={product.stock} type="number" min="0" required />
          <input
            name="image_url"
            className="sm:col-span-2 rounded-md border border-brand-300 px-3 py-2"
            defaultValue={product.image_url ?? ""}
            placeholder="Image URL (optional)"
          />
          <textarea
            name="description"
            className="sm:col-span-2 rounded-md border border-brand-300 px-3 py-2"
            rows={4}
            defaultValue={product.description}
            required
          />
          <button type="submit" className="sm:col-span-2 rounded-md bg-brand-900 px-4 py-2 text-sm font-semibold text-white">
            Update Product
          </button>
        </form>
      </div>
    </main>
  );
}

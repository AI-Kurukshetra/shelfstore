import Link from "next/link";
import { redirect } from "next/navigation";
import { createProduct } from "@/lib/supabaseClient";

function parseText(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

function parseNumber(value: FormDataEntryValue | null): number {
  if (typeof value !== "string") {
    return 0;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

async function createProductFormAction(formData: FormData): Promise<void> {
  "use server";

  await createProduct({
    name: parseText(formData.get("name")),
    description: parseText(formData.get("description")),
    price: parseNumber(formData.get("price")),
    category: parseText(formData.get("category")),
    stock: parseNumber(formData.get("stock")),
    image_url: parseText(formData.get("image_url")) || null
  });

  redirect("/admin/products");
}

export default function AdminAddProductPage() {
  return (
    <main className="min-h-screen bg-brand-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-xl border border-brand-200 bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-brand-900">Add Product</h1>
          <Link href="/admin/products" className="text-sm font-semibold text-brand-700 underline">
            Back to list
          </Link>
        </div>
        <form action={createProductFormAction} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input name="name" className="rounded-md border border-brand-300 px-3 py-2" placeholder="Name" required />
          <input name="category" className="rounded-md border border-brand-300 px-3 py-2" placeholder="Category" required />
          <input name="price" className="rounded-md border border-brand-300 px-3 py-2" placeholder="Price" type="number" min="0" step="0.01" required />
          <input name="stock" className="rounded-md border border-brand-300 px-3 py-2" placeholder="Stock" type="number" min="0" required />
          <input name="image_url" className="sm:col-span-2 rounded-md border border-brand-300 px-3 py-2" placeholder="Image URL" />
          <textarea
            name="description"
            className="sm:col-span-2 rounded-md border border-brand-300 px-3 py-2"
            rows={4}
            placeholder="Description"
            required
          />
          <button type="submit" className="sm:col-span-2 rounded-md bg-brand-900 px-4 py-2 text-sm font-semibold text-white">
            Save Product
          </button>
        </form>
      </div>
    </main>
  );
}

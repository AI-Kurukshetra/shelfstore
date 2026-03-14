import Link from "next/link";
import { getProducts } from "@/lib/supabaseClient";
import DeleteProductButton from "@/admin/products/DeleteProductButton";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-brand-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-2xl border border-brand-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-500">Admin Panel</p>
          <nav className="mt-4 space-y-2">
            <Link
              href="/admin/dashboard"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-brand-700 transition hover:bg-brand-100 hover:text-brand-900"
            >
              Dashboard
            </Link>
            <Link href="/admin/products" className="block rounded-lg bg-brand-900 px-3 py-2 text-sm font-semibold text-white">
              Products
            </Link>
            <Link
              href="/admin/orders"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-brand-700 transition hover:bg-brand-100 hover:text-brand-900"
            >
              Orders
            </Link>
          </nav>
        </aside>

        <div className="rounded-2xl border border-brand-200 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-2xl font-bold text-brand-900 sm:text-3xl">Products</h1>
            <Link
              href="/admin/products/add"
              className="rounded-md bg-brand-900 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Add Product
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-brand-200">
            <table className="min-w-full divide-y divide-brand-200 text-sm">
              <thead className="bg-brand-100 text-left text-brand-700">
                <tr>
                  <th className="px-4 py-3">Image</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {products.length > 0 ? (
                  products.map((product) => (
                    <tr key={product.id} className="border-t border-brand-100">
                      <td className="px-4 py-3">
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="h-12 w-12 rounded-md border border-brand-200 object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-dashed border-brand-300 text-[10px] font-medium uppercase tracking-wide text-brand-500">
                            No Img
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 font-medium text-brand-900">{product.name}</td>
                      <td className="px-4 py-3 text-brand-700">${product.price.toFixed(2)}</td>
                      <td className="px-4 py-3 text-brand-700">{product.category}</td>
                      <td className="px-4 py-3 text-brand-700">{product.stock}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/admin/products/edit/${product.id}`}
                            className="rounded-md border border-brand-300 px-3 py-1.5 text-xs font-semibold text-brand-800"
                          >
                            Edit
                          </Link>
                          <DeleteProductButton id={product.id} />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="px-4 py-8 text-center text-brand-600" colSpan={6}>
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

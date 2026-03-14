import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/supabaseClient";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-brand-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Storefront</p>
          <h1 className="mt-2 text-4xl font-black text-brand-900">All Products</h1>
          <p className="mt-3 text-brand-600">Browse premium shelves, racks, and storage systems.</p>
        </div>

        <div className="mt-8">
          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="rounded-2xl border border-brand-200 bg-white p-8 text-center text-brand-600">
              No products found.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

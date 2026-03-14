import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/supabaseClient";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="animate-fade-in rounded-xl border border-brand-200 bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-500">Storefront</p>
          <h1 className="mt-2 text-4xl font-black text-brand-900">All Products</h1>
          <p className="mt-3 text-brand-600">Browse premium shelves, racks, and storage systems.</p>
        </div>

        <div className="mt-8">
          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="rounded-xl border border-brand-200 bg-white p-8 text-center text-brand-600 shadow-sm">
              No products found.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/supabaseClient";

const categories = [
  {
    title: "Wall Shelves",
    description: "Space-saving shelves for living rooms, bedrooms, and offices."
  },
  {
    title: "Storage Racks",
    description: "Heavy-duty metal and wood racks for high-capacity storage."
  },
  {
    title: "Display Units",
    description: "Retail-ready fixtures to present products with style."
  }
];

export default async function HomePage() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-brand-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-12 text-white sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-700/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-brand-500/40 blur-3xl" />

          <div className="relative max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-200">ShelfStore Collection</p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Elevate Every Room With Smarter Storage
            </h1>
            <p className="mt-5 max-w-2xl text-brand-100">
              Discover shelves and racks designed for durability, clean aesthetics, and better organization.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-900 transition hover:bg-brand-100"
              >
                Shop Products
              </Link>
              <Link
                href="/cart"
                className="rounded-full border border-brand-300 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-800"
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Browse Categories</p>
            <h2 className="mt-1 text-3xl font-black text-brand-900">Find the Right Fit</h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-brand-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-brand-900">{category.title}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-600">{category.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Featured Products</p>
            <h2 className="mt-1 text-3xl font-black text-brand-900">Top Picks This Week</h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-brand-800 underline-offset-4 hover:underline">
            View all
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-brand-200 bg-white p-8 text-center text-brand-600">No featured products available.</div>
        )}
      </section>

      <Footer />
    </main>
  );
}

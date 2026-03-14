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

const featuredBenefits = [
  {
    title: "Durable Materials",
    description: "Built with high-quality steel and long-lasting finishes designed for everyday use.",
    icon: (
      <svg className="h-6 w-6 text-brand-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    )
  },
  {
    title: "Modern Design",
    description: "Minimal and elegant shelves that blend perfectly into contemporary spaces.",
    icon: (
      <svg className="h-6 w-6 text-brand-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 6h16" />
        <path d="M6 12h12" />
        <path d="M8 18h8" />
      </svg>
    )
  },
  {
    title: "Easy Installation",
    description: "Quick wall mounting with simple instructions and secure fittings.",
    icon: (
      <svg className="h-6 w-6 text-brand-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 12h14" />
        <path d="M12 5v14" />
        <path d="M7 7l10 10" />
      </svg>
    )
  }
];

const productUseCases = [
  {
    title: "Kitchen Storage",
    description: "Organize spices, utensils and kitchen essentials.",
    style: "bg-gradient-to-br from-amber-100 via-orange-50 to-white"
  },
  {
    title: "Bathroom Organizer",
    description: "Perfect for towels, toiletries and compact storage.",
    style: "bg-gradient-to-br from-cyan-100 via-sky-50 to-white"
  },
  {
    title: "Living Room Display",
    description: "Showcase books, decor and plants beautifully.",
    style: "bg-gradient-to-br from-emerald-100 via-green-50 to-white"
  },
  {
    title: "Workspace Shelving",
    description: "Keep desks organized with practical storage.",
    style: "bg-gradient-to-br from-slate-200 via-slate-50 to-white"
  }
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    text: "The shelves completely transformed my kitchen storage. Clean design and super sturdy."
  },
  {
    name: "David Kim",
    text: "Installation took less than 10 minutes and it looks amazing in my workspace."
  },
  {
    name: "Priya Sharma",
    text: "Great quality and minimal design. Perfect for small apartments."
  }
];

export default async function HomePage() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-14">
        <div className="animate-fade-in relative overflow-hidden rounded-xl border border-brand-200 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-900 px-8 py-14 text-white shadow-md sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-8 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_55%)]" />

          <div className="relative max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-200">ShelfStore Collection</p>
            <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Elevate Every Room With Smarter Storage</h1>
            <p className="mt-6 max-w-2xl text-brand-100">
              Discover shelves and racks designed for durability, clean aesthetics, and better organization.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="rounded-xl bg-white px-7 py-3 text-sm font-bold text-brand-900 shadow-sm transition-all hover:scale-[1.02] hover:bg-brand-100"
              >
                Shop Products
              </Link>
              <Link
                href="/cart"
                className="rounded-xl border border-white/35 px-7 py-3 text-sm font-bold text-white transition-all hover:scale-[1.02] hover:bg-white/10"
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">Why ShelfStore?</h2>
          <p className="mt-4 text-base text-brand-600 sm:text-lg">Smart storage designed for modern homes.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredBenefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-xl border border-brand-200 bg-brand-50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="inline-flex rounded-lg bg-white p-3 shadow-sm">{benefit.icon}</div>
              <h3 className="mt-5 text-xl font-bold text-brand-900">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-6 text-brand-700">{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-500">Browse Categories</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">Find the Right Fit</h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.title}
              className="animate-fade-in rounded-xl border border-brand-200 bg-white p-6 shadow-sm transition-all hover:scale-[1.02] hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-brand-900">{category.title}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-600">{category.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">Designed For Every Room</h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {productUseCases.map((useCase) => (
            <article
              key={useCase.title}
              className={`group relative overflow-hidden rounded-xl border border-brand-200 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${useCase.style}`}
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.8),transparent_50%)]" />
              <h3 className="relative text-2xl font-black text-brand-900">{useCase.title}</h3>
              <p className="relative mt-4 max-w-sm text-sm leading-6 text-brand-700">{useCase.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-8 pt-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-500">Featured Products</p>
            <h2 className="mt-2 text-3xl font-black text-brand-900">Top Picks This Week</h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-brand-800 transition-all hover:scale-[1.02] hover:underline">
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
          <div className="rounded-xl border border-brand-200 bg-white p-8 text-center text-brand-600 shadow-sm">
            No featured products available.
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">Customers Love ShelfStore</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-xl border border-brand-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <svg className="h-8 w-8 text-brand-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7.6 11A3.6 3.6 0 004 14.6V19h6v-4.4A3.6 3.6 0 006.4 11H7.6zm10 0a3.6 3.6 0 00-3.6 3.6V19h6v-4.4A3.6 3.6 0 0016.4 11h1.2z" />
              </svg>
              <p className="mt-4 text-sm leading-6 text-brand-700">{testimonial.text}</p>
              <p className="mt-5 text-sm font-bold text-brand-900">{testimonial.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-xl bg-gradient-to-r from-brand-900 via-brand-800 to-brand-900 p-10 text-white shadow-md sm:p-14">
            <h2 className="text-white text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">Built For Better Storage</h2>
            <p className="mt-5 max-w-3xl text-brand-100">
              ShelfStore was created to bring simple, durable and modern storage solutions into everyday homes. Our
              shelves combine thoughtful design with long-lasting materials so you can organize your space beautifully.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-xl bg-slate-900 px-8 py-14 text-center text-white shadow-md sm:px-12">
            <h2 className="text-white text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">Upgrade Your Storage Today</h2>
            <p className="mx-auto mt-5 max-w-2xl text-slate-300">
              Discover shelves designed to organize and elevate your space.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/products"
                className="rounded-xl bg-white px-7 py-3 text-sm font-bold text-slate-900 transition-all hover:-translate-y-0.5 hover:bg-slate-100"
              >
                Shop Products
              </Link>
              <Link
                href="/cart"
                className="rounded-xl border border-white/40 px-7 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

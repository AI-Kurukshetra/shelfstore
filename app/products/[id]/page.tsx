import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getProductById } from "@/lib/supabaseClient";

type ProductDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const stockStatus =
    product.stock > 10
      ? {
          label: "In Stock",
          className: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
        }
      : product.stock > 0
        ? {
            label: "Low Stock",
            className: "bg-amber-50 text-amber-700 ring-amber-600/20",
          }
        : {
            label: "Out of Stock",
            className: "bg-rose-50 text-rose-700 ring-rose-600/20",
          };

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 text-sm text-slate-500">
          <Link href="/products" className="font-medium text-slate-700 transition hover:text-slate-900 hover:underline">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-5 lg:items-start">
          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-3">
            <div className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-slate-500">No image available</div>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
            <div className="space-y-5">
              <p className="text-xs uppercase tracking-wide text-slate-500">{product.category}</p>
              <h1 className="text-3xl font-bold text-slate-900">{product.name}</h1>
              <p className="text-2xl font-semibold text-slate-800">${product.price.toFixed(2)}</p>
              <p className="leading-relaxed text-slate-600">{product.description || "No description available."}</p>

              <div className="space-y-3 text-sm text-slate-700">
                <p className="flex items-center gap-2">
                  <span className="font-medium text-slate-900">Stock status:</span>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${stockStatus.className}`}
                  >
                    {stockStatus.label}
                  </span>
                </p>
                <p>
                  <span className="font-medium text-slate-900">SKU:</span> {product.id}
                </p>
              </div>

              <AddToCartButton
                product={{ id: product.id, name: product.name, price: product.price, image_url: product.image_url }}
                className="w-full rounded-xl bg-slate-900 py-3 text-white transition-all hover:scale-[1.02] hover:bg-slate-800"
              />

              <div className="mt-6 rounded-xl border bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-800">Free shipping on orders above $50.</p>
                <p className="mt-1 text-sm text-slate-600">Delivery within 3-5 business days.</p>
              </div>

              <Link
                href="/products"
                className="inline-flex text-sm font-medium text-slate-700 transition hover:text-slate-900 hover:underline"
              >
                Back to Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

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

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-brand-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 text-sm text-brand-600">
          <Link href="/products" className="font-semibold text-brand-800 hover:underline">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-brand-200 bg-white shadow-sm">
            <div className="relative aspect-square bg-brand-100">
              {product.image_url ? (
                <Image src={product.image_url} alt={product.name} fill className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-brand-600">No image available</div>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-brand-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-500">{product.category}</p>
            <h1 className="mt-2 text-4xl font-black text-brand-900">{product.name}</h1>
            <p className="mt-4 text-3xl font-black text-brand-900">${product.price.toFixed(2)}</p>

            <p className="mt-5 leading-7 text-brand-700">{product.description || "No description available."}</p>

            <div className="mt-6 rounded-xl bg-brand-100 p-4 text-sm text-brand-700">
              <p>
                <span className="font-semibold text-brand-900">Stock:</span> {product.stock}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-brand-900">SKU:</span> {product.id}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <AddToCartButton
                product={{ id: product.id, name: product.name, price: product.price, image_url: product.image_url }}
              />
              <Link
                href="/products"
                className="rounded-lg border border-brand-300 px-6 py-3 text-sm font-semibold text-brand-900 transition hover:bg-brand-100"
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

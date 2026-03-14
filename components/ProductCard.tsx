import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group animate-fade-in overflow-hidden rounded-xl border border-brand-200 bg-white shadow-sm transition-all hover:scale-[1.02] hover:shadow-md">
      <Link href={`/products/${product.id}`} className="block" aria-label={`View ${product.name}`}>
        <div className="relative aspect-square overflow-hidden bg-brand-100">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm font-medium text-brand-600">No image available</div>
          )}
        </div>
      </Link>

      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-500">{product.category}</p>
          <h3 className="mt-2 line-clamp-1 text-lg font-bold text-brand-900">{product.name}</h3>
          <p className="mt-2 text-2xl font-black text-brand-900">${product.price.toFixed(2)}</p>
        </div>

        <AddToCartButton
          product={{ id: product.id, name: product.name, price: product.price, image_url: product.image_url }}
          className="w-full"
        />
      </div>
    </article>
  );
}

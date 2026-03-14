"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

type AddToCartButtonProps = {
  product: {
    id: string;
    name: string;
    price: number;
    image_url: string | null;
  };
  className?: string;
};

export default function AddToCartButton({ product, className = "" }: AddToCartButtonProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddToCart = () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url
    });
    setShowToast(true);

    setTimeout(() => {
      router.push("/cart");
    }, 650);
  };

  return (
    <>
      {showToast && (
        <div className="fixed right-4 top-4 z-50 rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white shadow-md">
          Product added to cart
        </div>
      )}

      <button
        onClick={handleAddToCart}
        disabled={isSubmitting}
        className={`rounded-xl bg-brand-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
      >
        Add to Cart
      </button>
    </>
  );
}

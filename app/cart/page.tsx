"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-4xl font-black text-brand-900">Your Cart</h1>
        <p className="mt-2 text-brand-600">Review items, update quantities, and continue to checkout.</p>

        <div className="mt-8 grid animate-fade-in gap-6 lg:grid-cols-[1.65fr_1fr]">
          <div className="space-y-4">
            {cartItems.length === 0 ? (
              <article className="rounded-xl border border-brand-200 bg-white p-8 text-center shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 7H7"
                    />
                    <circle cx="10" cy="19" r="1.4" />
                    <circle cx="17" cy="19" r="1.4" />
                  </svg>
                </div>
                <p className="mt-4 text-brand-700">Your cart is empty</p>
                <Link
                  href="/products"
                  className="mt-4 inline-flex items-center justify-center rounded-xl border border-brand-300 px-4 py-2 text-sm font-semibold text-brand-900 transition-all hover:scale-[1.02] hover:bg-brand-100"
                >
                  Browse Products
                </Link>
              </article>
            ) : (
              cartItems.map((item) => (
                <article key={item.id} className="rounded-xl border border-brand-200 bg-white p-5 shadow-sm transition-all hover:shadow-md">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-brand-200 bg-brand-100">
                        {item.image ? (
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-brand-600">No image</div>
                        )}
                      </div>

                      <div>
                        <h2 className="text-lg font-bold text-brand-900">{item.name}</h2>
                        <p className="mt-1 text-sm text-brand-600">${item.price.toFixed(2)} each</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center rounded-xl border border-brand-300 bg-white">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="px-3 py-1.5 text-brand-700 transition-all hover:bg-brand-100"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          -
                        </button>
                        <span className="min-w-9 text-center text-sm font-semibold text-brand-900">{item.quantity}</span>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="px-3 py-1.5 text-brand-700 transition-all hover:bg-brand-100"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-xl border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition-all hover:scale-[1.02] hover:bg-red-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          <aside className="h-fit rounded-xl border border-brand-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-brand-900">Order Summary</h2>
            <div className="mt-4 space-y-3 text-sm text-brand-700">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t border-brand-200 pt-3 text-base font-bold text-brand-900">
                <div className="flex items-center justify-between">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-brand-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-brand-800"
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}

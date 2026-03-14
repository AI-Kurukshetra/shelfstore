"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, clearCart } = useCart();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [formError, setFormError] = useState("");

  const subtotal = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const totalPrice = subtotal;

  const handlePlaceOrder = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedAddress) {
      setFormError("Please fill in all customer details.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (cartItems.length === 0) {
      setFormError("Your cart is empty.");
      return;
    }

    const order = {
      id: `ORD-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
      date: new Date().toISOString(),
      items: cartItems,
      total: totalPrice,
      paymentMethod: "Cash on Delivery" as const,
      status: "Order Placed" as const
    };

    const existingOrdersRaw = localStorage.getItem("orders");
    let existingOrders: typeof order[] = [];

    if (existingOrdersRaw) {
      try {
        const parsedOrders = JSON.parse(existingOrdersRaw);
        existingOrders = Array.isArray(parsedOrders) ? parsedOrders : [];
      } catch {
        existingOrders = [];
      }
    }

    localStorage.setItem("orders", JSON.stringify([...existingOrders, order]));

    clearCart();
    router.push("/order-success");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-4xl font-black text-brand-900">Checkout</h1>
        <p className="mt-2 text-brand-600">Enter shipping details and confirm your order.</p>

        <div className="mt-8 grid animate-fade-in gap-6 lg:grid-cols-[1.65fr_1fr]">
          <form className="rounded-xl border border-brand-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-brand-900">Customer Details</h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-brand-700">Full Name</label>
                <input
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="w-full rounded-xl border border-brand-300 px-3 py-2.5 outline-none ring-brand-300 transition-all focus:ring"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-brand-700">Email</label>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl border border-brand-300 px-3 py-2.5 outline-none ring-brand-300 transition-all focus:ring"
                  placeholder="jane@example.com"
                  type="email"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-brand-700">Phone</label>
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="w-full rounded-xl border border-brand-300 px-3 py-2.5 outline-none ring-brand-300 transition-all focus:ring"
                  placeholder="(555) 123-4567"
                  type="tel"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-brand-700">Address</label>
                <textarea
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  className="w-full rounded-xl border border-brand-300 px-3 py-2.5 outline-none ring-brand-300 transition-all focus:ring"
                  rows={4}
                  placeholder="Street address, city, state, ZIP"
                />
              </div>

              <div className="sm:col-span-2">
                <h3 className="mb-2 text-sm font-semibold text-brand-900">Payment Method</h3>
                <div className="rounded-xl border border-brand-200 bg-brand-50 p-4">
                  <span className="inline-flex rounded-full bg-brand-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    Cash on Delivery
                  </span>
                  <div className="mt-3 space-y-2">
                  <label className="flex items-center gap-2 text-sm text-brand-800">
                    <input type="radio" name="payment" checked readOnly />
                    <span>Cash on Delivery (COD)</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm text-brand-500">
                    <input type="radio" name="payment" disabled />
                    <span>Online Payment (Disabled for now)</span>
                  </label>
                  </div>
                </div>
              </div>
            </div>

            {formError && <p className="mt-4 text-sm font-medium text-red-600">{formError}</p>}
          </form>

          <aside className="h-fit rounded-xl border border-brand-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-brand-900">Order Summary</h2>
            <ul className="mt-4 space-y-3 text-sm text-brand-700">
              {cartItems.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-3">
                  <span>
                    {item.name} <span className="text-brand-500">x{item.quantity}</span>
                  </span>
                  <span>${(item.quantity * item.price).toFixed(2)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-brand-200 pt-4 text-sm text-brand-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-base font-bold text-brand-900">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              type="button"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-brand-900 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-brand-800"
            >
              Place Order
            </button>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}

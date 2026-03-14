"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function generateOrderNumber() {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `ORD-${Date.now().toString().slice(-6)}-${randomPart}`;
}

export default function OrderSuccessPage() {
  const router = useRouter();
  const [orderNumber] = useState(generateOrderNumber);

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-white">
      <section className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-16">
        <div className="animate-fade-in w-full max-w-2xl rounded-xl border border-brand-200 bg-white p-8 text-center shadow-md sm:p-12">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
            <svg viewBox="0 0 24 24" className="h-14 w-14 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
            </svg>
          </div>

          <h1 className="mt-6 text-3xl font-black text-brand-900 sm:text-4xl">Order Placed Successfully</h1>
          <p className="mt-4 text-brand-700">
            Order Number: <span className="font-bold text-brand-900">{orderNumber}</span>
          </p>
          <p className="mt-2 text-sm text-brand-600">Thank you for shopping with us. Redirecting to homepage in 5 seconds.</p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-brand-800"
            >
              Continue Shopping
            </Link>
            <Link
              href="/orders"
              className="inline-flex items-center justify-center rounded-xl border border-brand-300 px-5 py-3 text-sm font-semibold text-brand-900 transition-all hover:scale-[1.02] hover:bg-brand-100"
            >
              View Orders
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

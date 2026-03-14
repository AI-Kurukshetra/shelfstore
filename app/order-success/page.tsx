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
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-brand-50">
      <section className="mx-auto flex min-h-screen max-w-3xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full rounded-2xl border border-brand-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
            <svg viewBox="0 0 24 24" className="h-14 w-14 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
            </svg>
          </div>

          <h1 className="mt-6 text-3xl font-black text-brand-900 sm:text-4xl">Your order has been placed successfully!</h1>
          <p className="mt-4 text-brand-700">
            Order Number: <span className="font-bold text-brand-900">{orderNumber}</span>
          </p>
          <p className="mt-2 text-sm text-brand-600">Redirecting to homepage in 5 seconds...</p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

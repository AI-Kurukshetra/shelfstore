import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-lg font-bold text-brand-900">ShelfStore</p>
          <p className="mt-1 text-sm text-brand-600">Modern shelving and rack solutions for every space.</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-brand-700">
          <Link href="/products" className="transition-all hover:scale-[1.02] hover:text-brand-900">
            Shop
          </Link>
          <Link href="/cart" className="transition-all hover:scale-[1.02] hover:text-brand-900">
            Cart
          </Link>
          <Link href="/checkout" className="transition-all hover:scale-[1.02] hover:text-brand-900">
            Checkout
          </Link>
          <Link href="/admin/dashboard" className="transition-all hover:scale-[1.02] hover:text-brand-900">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/orders", label: "Orders" },
  { href: "/admin", label: "Admin" }
];

export default function Navbar() {
  const { cartItems } = useCart();
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-black tracking-tight text-brand-900 transition-all hover:opacity-90">
          ShelfStore
        </Link>

        <ul className="flex items-center gap-1 text-sm font-semibold text-brand-700 sm:gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group relative inline-flex items-center gap-1 rounded-xl px-3 py-2 transition-all hover:scale-[1.02] hover:text-brand-900 sm:px-4"
              >
                {link.href === "/cart" && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2 10h10l2-7H7" />
                    <circle cx="10" cy="19" r="1.2" />
                    <circle cx="17" cy="19" r="1.2" />
                  </svg>
                )}
                {link.label}
                {link.href === "/cart" && (
                  <span className="rounded-full bg-brand-900 px-2 py-0.5 text-xs font-bold text-white">{totalQuantity}</span>
                )}
                <span className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 bg-brand-900 transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

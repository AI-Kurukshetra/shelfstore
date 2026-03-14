"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/orders", label: "Orders" },
  { href: "/checkout", label: "Checkout" },
  { href: "/admin", label: "Admin" }
];

export default function Navbar() {
  const { cartItems } = useCart();
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-200/70 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-black tracking-tight text-brand-900">
          ShelfStore
        </Link>

        <ul className="flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-700">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-full px-4 py-2 transition hover:bg-brand-100 hover:text-brand-900"
              >
                {link.label}
                {link.href === "/cart" && (
                  <span className="ml-1 text-brand-900">{`(${totalQuantity})`}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

type OrderedItem = {
  id: string | number;
  name: string;
  price: number;
  image?: string;
  image_url?: string;
  quantity: number;
};

type Order = {
  id: string;
  date: string;
  items: OrderedItem[];
  total: number;
  paymentMethod: string;
  status: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const getStatusBadgeClass = (status: string) => {
    if (status === "Order Placed") {
      return "bg-emerald-100 text-emerald-700";
    }

    return "bg-brand-100 text-brand-700";
  };

  useEffect(() => {
    const storedOrders = localStorage.getItem("orders");

    if (!storedOrders) {
      setHasLoaded(true);
      return;
    }

    try {
      const parsedOrders = JSON.parse(storedOrders);
      if (Array.isArray(parsedOrders)) {
        setOrders(parsedOrders);
      } else {
        setOrders([]);
      }
    } catch {
      setOrders([]);
    } finally {
      setHasLoaded(true);
    }
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-100 via-brand-50 to-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-4xl font-black text-brand-900">My Orders</h1>
        <p className="mt-2 text-brand-600">Track your placed orders and review ordered items.</p>

        {!hasLoaded ? (
          <div className="mt-8 rounded-xl border border-brand-200 bg-white p-8 text-brand-700 shadow-sm">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="mt-8 rounded-xl border border-brand-200 bg-white p-8 text-brand-700 shadow-sm">
            No orders found yet.
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {orders
              .slice()
              .reverse()
              .map((order) => (
                <article key={order.id} className="animate-fade-in rounded-xl border border-brand-200 bg-white p-6 shadow-sm">
                  <div className="grid gap-3 text-sm text-brand-700 sm:grid-cols-2 lg:grid-cols-4">
                    <p>
                      <span className="font-semibold text-brand-900">Order ID:</span> {order.id}
                    </p>
                    <p>
                      <span className="font-semibold text-brand-900">Order Date:</span>{" "}
                      {new Date(order.date).toLocaleDateString()}
                    </p>
                    <p>
                      <span className="font-semibold text-brand-900">Total Amount:</span> ${order.total.toFixed(2)}
                    </p>
                    <p>
                      <span className="font-semibold text-brand-900">Payment Method:</span> {order.paymentMethod}
                    </p>
                  </div>
                  <div className="mt-3">
                    <p>
                      <span className="font-semibold text-brand-900">Status:</span>
                      <span className={`ml-2 rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusBadgeClass(order.status)}`}>
                        {order.status}
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 border-t border-brand-200 pt-5">
                    <h2 className="text-lg font-bold text-brand-900">Products</h2>
                    <div className="mt-4 space-y-3">
                      {order.items.map((item, idx) => {
                        const productImage = item.image || item.image_url || "";
                        return (
                          <div
                            key={`${order.id}-${item.id}-${idx}`}
                            className="flex flex-col gap-3 rounded-xl border border-brand-200 bg-brand-50 p-3 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="flex items-center gap-3">
                              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-brand-200 bg-white">
                                {productImage ? (
                                  <img src={productImage} alt={item.name} className="h-full w-full object-cover" />
                                ) : (
                                  <div className="flex h-full items-center justify-center text-xs text-brand-600">No image</div>
                                )}
                              </div>
                              <p className="font-semibold text-brand-900">{item.name}</p>
                            </div>

                            <div className="flex items-center gap-5 text-sm text-brand-700">
                              <p>
                                <span className="font-medium text-brand-900">Qty:</span> {item.quantity}
                              </p>
                              <p>
                                <span className="font-medium text-brand-900">Price:</span> ${item.price.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </article>
              ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

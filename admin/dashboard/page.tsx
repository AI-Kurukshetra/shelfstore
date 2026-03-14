import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-brand-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-brand-900">Admin Dashboard</h1>
        <p className="mt-2 text-brand-700">Manage catalogue, inventory, and product content.</p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-brand-200 bg-white p-4">
            <p className="text-sm text-brand-600">Total Products</p>
            <p className="mt-1 text-2xl font-bold text-brand-900">0</p>
          </div>
          <div className="rounded-xl border border-brand-200 bg-white p-4">
            <p className="text-sm text-brand-600">Low Stock Items</p>
            <p className="mt-1 text-2xl font-bold text-brand-900">0</p>
          </div>
          <div className="rounded-xl border border-brand-200 bg-white p-4">
            <p className="text-sm text-brand-600">Orders Today</p>
            <p className="mt-1 text-2xl font-bold text-brand-900">0</p>
          </div>
        </div>
        <div className="mt-8 flex gap-3">
          <Link href="/admin/products" className="rounded-md bg-brand-900 px-4 py-2 text-sm font-semibold text-white">
            Manage Products
          </Link>
          <Link href="/admin/products/add" className="rounded-md border border-brand-300 px-4 py-2 text-sm font-semibold text-brand-900">
            Add New Product
          </Link>
        </div>
      </div>
    </main>
  );
}

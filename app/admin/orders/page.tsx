export default function AdminOrdersPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Orders</h1>
        <p className="text-sm text-slate-600">Manage and track incoming orders.</p>
      </section>
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">No orders yet.</p>
      </section>
    </div>
  );
}

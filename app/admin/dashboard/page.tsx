export default function Dashboard() {
  return (
    <div className="flex">

      <aside className="w-64 bg-gray-100 p-6">
        <h2 className="font-bold text-lg mb-6">Admin</h2>

        <nav className="space-y-3">
          <a href="/admin/dashboard">Dashboard</a>
          <a href="/admin/products">Products</a>
        </nav>
      </aside>

      <main className="p-8 flex-1">
        <h1 className="text-2xl font-bold">
          ShelfStore Admin Dashboard
        </h1>
      </main>

    </div>
  )
}
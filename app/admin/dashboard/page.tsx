const metrics = [
  {
    label: "Total Revenue",
    value: "$12,450",
    growth: "+4.2%",
  },
  {
    label: "Orders",
    value: "132",
    growth: "+8%",
  },
  {
    label: "Customers",
    value: "84",
    growth: "+3 today",
  },
  {
    label: "Conversion Rate",
    value: "2.4%",
    growth: "+0.6%",
  },
];

const recentOrders = [
  { id: "#1021", customer: "Sarah Mitchell", date: "Mar 12", status: "Completed", total: "$120" },
  { id: "#1020", customer: "David Kim", date: "Mar 11", status: "Processing", total: "$75" },
  { id: "#1019", customer: "Priya Sharma", date: "Mar 10", status: "Completed", total: "$98" },
  { id: "#1018", customer: "John Carter", date: "Mar 10", status: "Shipped", total: "$60" },
  { id: "#1017", customer: "Emma Brown", date: "Mar 9", status: "Completed", total: "$140" },
];

const statusClasses: Record<string, string> = {
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Processing: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Shipped: "bg-sky-50 text-sky-700 ring-sky-600/20",
};

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-600">Store performance overview</p>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-600">{metric.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{metric.value}</p>
            <span className="mt-3 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
              {metric.growth}
            </span>
          </article>
        ))}
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Sales Overview</h2>
        <p className="mt-1 text-sm text-slate-500">Last 7 days performance</p>
        <div className="mt-4 flex h-64 w-full items-center justify-center rounded-xl bg-white p-4">
          <svg
            viewBox="0 0 700 220"
            className="h-full w-full"
            role="img"
            aria-label="Static weekly sales trend chart"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="salesAreaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.04" />
              </linearGradient>
            </defs>

            <line x1="0" y1="40" x2="700" y2="40" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="0" y1="80" x2="700" y2="80" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="0" y1="120" x2="700" y2="120" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="0" y1="160" x2="700" y2="160" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="0" y1="200" x2="700" y2="200" stroke="#e2e8f0" strokeWidth="1" />

            <path
              d="M40 170 C90 155, 120 130, 160 138 C210 148, 240 118, 280 105 C330 88, 360 95, 400 112 C450 130, 480 84, 520 72 C570 56, 610 64, 660 48 L660 200 L40 200 Z"
              fill="url(#salesAreaGradient)"
            />
            <path
              d="M40 170 C90 155, 120 130, 160 138 C210 148, 240 118, 280 105 C330 88, 360 95, 400 112 C450 130, 480 84, 520 72 C570 56, 610 64, 660 48"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="mt-3 grid grid-cols-7 text-center text-xs font-medium text-slate-500">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Recent Orders</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-3 py-2 font-medium">Order ID</th>
                <th className="px-3 py-2 font-medium">Customer</th>
                <th className="px-3 py-2 font-medium">Date</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2 font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentOrders.map((order) => (
                <tr key={order.id} className="text-slate-700">
                  <td className="px-3 py-3 font-medium text-slate-900">{order.id}</td>
                  <td className="px-3 py-3">{order.customer}</td>
                  <td className="px-3 py-3">{order.date}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                        statusClasses[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-medium text-slate-900">{order.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

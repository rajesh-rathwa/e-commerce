import React from "react";
import {
  ArrowTrendingUpIcon,
  ShoppingCartIcon,
  UsersIcon,
  CubeIcon,
} from "@heroicons/react/24/outline";

const AdminDashboard = () => {
  const stats = [
    {
      label: "Total Revenue",
      value: "$42,780",
      change: "+12.5%",
      icon: ArrowTrendingUpIcon,
      accent: "from-primary/10 to-primary/5",
    },
    {
      label: "Orders",
      value: "1,248",
      change: "+7.8%",
      icon: ShoppingCartIcon,
      accent: "from-accent/10 to-accent/5",
    },
    {
      label: "Customers",
      value: "3,512",
      change: "+5.2%",
      icon: UsersIcon,
      accent: "from-secondary/20 to-secondary/5",
    },
    {
      label: "Products",
      value: "286",
      change: "+3.1%",
      icon: CubeIcon,
      accent: "from-emerald-200/40 to-emerald-50",
    },
  ];

  const recentOrders = [
    { id: "ORD-1024", customer: "Ava Johnson", total: "$128.40", status: "Paid" },
    { id: "ORD-1023", customer: "Liam Patel", total: "$54.20", status: "Pending" },
    { id: "ORD-1022", customer: "Sophia Lee", total: "$98.00", status: "Paid" },
    { id: "ORD-1021", customer: "Noah Garcia", total: "$42.15", status: "Refunded" },
  ];

  const topProducts = [
    { name: "Fresh Organic Tomatoes", sold: 214, revenue: "$850.20" },
    { name: "Organic Apples", sold: 176, revenue: "$720.45" },
    { name: "Whole Wheat Bread", sold: 148, revenue: "$520.10" },
    { name: "Fresh Strawberries", sold: 132, revenue: "$492.30" },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">{stat.label}</p>
                <p className="text-2xl font-bold text-zinc-900 mt-1">
                  {stat.value}
                </p>
                <p className="text-sm text-emerald-600 mt-2">
                  {stat.change} this month
                </p>
              </div>
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.accent} flex items-center justify-center`}
              >
                <stat.icon className="w-6 h-6 text-zinc-700" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-xl font-semibold text-zinc-900 mb-4">
            Sales Overview
          </h3>
          <div className="space-y-4">
            {[
              { label: "Mon", value: 62 },
              { label: "Tue", value: 48 },
              { label: "Wed", value: 78 },
              { label: "Thu", value: 55 },
              { label: "Fri", value: 90 },
              { label: "Sat", value: 70 },
              { label: "Sun", value: 40 },
            ].map((item) => (
              <div key={item.label} className="flex items-center space-x-4">
                <span className="w-10 text-sm text-zinc-500">{item.label}</span>
                <div className="flex-1 h-3 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-zinc-700">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-xl font-semibold text-zinc-900 mb-4">
            Top Products
          </h3>
          <div className="space-y-4">
            {topProducts.map((product) => (
              <div
                key={product.name}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-zinc-900">{product.name}</p>
                  <p className="text-sm text-zinc-500">
                    {product.sold} sold
                  </p>
                </div>
                <p className="font-semibold text-primary">{product.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-zinc-900">Recent Orders</h3>
          <button className="text-primary font-semibold hover:underline">
            View all
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-zinc-500 border-b">
                <th className="py-3 pr-4 font-medium">Order ID</th>
                <th className="py-3 pr-4 font-medium">Customer</th>
                <th className="py-3 pr-4 font-medium">Total</th>
                <th className="py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b last:border-none">
                  <td className="py-3 pr-4 font-semibold text-zinc-900">
                    {order.id}
                  </td>
                  <td className="py-3 pr-4 text-zinc-600">{order.customer}</td>
                  <td className="py-3 pr-4 text-zinc-600">{order.total}</td>
                  <td className="py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === "Paid"
                          ? "bg-emerald-100 text-emerald-700"
                          : order.status === "Pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

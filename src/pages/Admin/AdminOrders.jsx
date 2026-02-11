import React, { useMemo, useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

const AdminOrders = () => {
  const [filter, setFilter] = useState("all");

  const orders = useMemo(
    () => [
      {
        id: "ORD-2026-1041",
        customer: "Ava Johnson",
        total: 128.4,
        status: "Paid",
        date: "Feb 1, 2026",
      },
      {
        id: "ORD-2026-1040",
        customer: "Liam Patel",
        total: 54.2,
        status: "Pending",
        date: "Feb 1, 2026",
      },
      {
        id: "ORD-2026-1039",
        customer: "Sophia Lee",
        total: 98.0,
        status: "Shipped",
        date: "Jan 31, 2026",
      },
      {
        id: "ORD-2026-1038",
        customer: "Noah Garcia",
        total: 42.15,
        status: "Refunded",
        date: "Jan 31, 2026",
      },
      {
        id: "ORD-2026-1037",
        customer: "Mia Chen",
        total: 164.9,
        status: "Paid",
        date: "Jan 30, 2026",
      },
    ],
    [],
  );

  const filteredOrders =
    filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const statusStyles = {
    Paid: "bg-emerald-100 text-emerald-700",
    Pending: "bg-amber-100 text-amber-700",
    Shipped: "bg-blue-100 text-blue-700",
    Refunded: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6">
      <div className="card p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">Orders</h2>
          <p className="text-zinc-600">
            Track, manage, and fulfill customer orders.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="input-field pr-10"
            >
              <option value="all">All Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Refunded">Refunded</option>
            </select>
            <ChevronDownIcon className="w-4 h-4 text-zinc-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <button className="btn-outline">Export</button>
        </div>
      </div>

      <div className="card p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-zinc-500 border-b">
                <th className="py-3 pr-4 font-medium">Order ID</th>
                <th className="py-3 pr-4 font-medium">Customer</th>
                <th className="py-3 pr-4 font-medium">Date</th>
                <th className="py-3 pr-4 font-medium">Total</th>
                <th className="py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b last:border-none">
                  <td className="py-3 pr-4 font-semibold text-zinc-900">
                    {order.id}
                  </td>
                  <td className="py-3 pr-4 text-zinc-600">
                    {order.customer}
                  </td>
                  <td className="py-3 pr-4 text-zinc-600">{order.date}</td>
                  <td className="py-3 pr-4 text-zinc-600">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        statusStyles[order.status]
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

export default AdminOrders;

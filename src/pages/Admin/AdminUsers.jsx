import React, { useMemo } from "react";
import { UserPlusIcon } from "@heroicons/react/24/outline";

const AdminUsers = () => {
  const users = useMemo(
    () => [
      {
        id: "USR-001",
        name: "Ava Johnson",
        email: "ava.johnson@email.com",
        role: "Customer",
        status: "Active",
      },
      {
        id: "USR-002",
        name: "Liam Patel",
        email: "liam.patel@email.com",
        role: "Customer",
        status: "Active",
      },
      {
        id: "USR-003",
        name: "Sophia Lee",
        email: "sophia.lee@email.com",
        role: "Admin",
        status: "Active",
      },
      {
        id: "USR-004",
        name: "Noah Garcia",
        email: "noah.garcia@email.com",
        role: "Customer",
        status: "Inactive",
      },
    ],
    [],
  );

  return (
    <div className="space-y-6">
      <div className="card p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">Users</h2>
          <p className="text-zinc-600">
            Manage access, roles, and customer accounts.
          </p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <UserPlusIcon className="w-5 h-5" />
          <span>Invite User</span>
        </button>
      </div>

      <div className="card p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-zinc-500 border-b">
                <th className="py-3 pr-4 font-medium">User</th>
                <th className="py-3 pr-4 font-medium">Role</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b last:border-none">
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-zinc-900">{user.name}</p>
                    <p className="text-xs text-zinc-500">{user.email}</p>
                  </td>
                  <td className="py-3 pr-4 text-zinc-600">{user.role}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.status === "Active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="text-primary hover:underline">
                      View profile
                    </button>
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

export default AdminUsers;

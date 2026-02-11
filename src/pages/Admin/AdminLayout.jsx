import React, { useMemo, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  Squares2X2Icon,
  CubeIcon,
  ClipboardDocumentListIcon,
  UsersIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon,
  BellIcon,
} from "@heroicons/react/24/outline";

const AdminLayout = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const pageTitle = useMemo(() => {
    if (location.pathname.startsWith("/admin/products")) return "Products";
    if (location.pathname.startsWith("/admin/orders")) return "Orders";
    if (location.pathname.startsWith("/admin/users")) return "Users";
    if (location.pathname.startsWith("/admin/settings")) return "Settings";
    return "Dashboard";
  }, [location.pathname]);

  const navItems = [
    { name: "Dashboard", to: "/admin", icon: Squares2X2Icon },
    { name: "Products", to: "/admin/products", icon: CubeIcon },
    {
      name: "Orders",
      to: "/admin/orders",
      icon: ClipboardDocumentListIcon,
    },
    { name: "Users", to: "/admin/users", icon: UsersIcon },
    { name: "Settings", to: "/admin/settings", icon: Cog6ToothIcon },
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-zinc-200 transform transition-transform duration-200 lg:static lg:translate-x-0 ${
            isMobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="h-20 flex items-center justify-between px-6 border-b border-zinc-200">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-primary p-2 rounded-lg">
                <Squares2X2Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">Admin Panel</p>
                <h2 className="text-lg font-bold text-zinc-900">
                  Grocery Store
                </h2>
              </div>
            </Link>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-zinc-100"
              aria-label="Close menu"
            >
              <XMarkIcon className="w-5 h-5 text-zinc-600" />
            </button>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/admin"}
                onClick={() => setIsMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-zinc-700 hover:bg-zinc-100"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="px-4">
            <div className="card p-4 mt-4">
              <p className="text-sm text-zinc-500">Need Help?</p>
              <p className="text-zinc-900 font-semibold mt-1">
                Contact Support
              </p>
              <button className="btn-outline w-full mt-3 text-sm py-2">
                Open Ticket
              </button>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {isMobileOpen && (
          <button
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            aria-label="Close menu overlay"
          />
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-zinc-200">
            <div className="h-20 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsMobileOpen(true)}
                  className="lg:hidden p-2 rounded-lg hover:bg-zinc-100"
                  aria-label="Open menu"
                >
                  <Bars3Icon className="w-6 h-6 text-zinc-700" />
                </button>
                <div>
                  <p className="text-sm text-zinc-500">Admin</p>
                  <h1 className="text-2xl font-bold text-zinc-900">
                    {pageTitle}
                  </h1>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="hidden md:flex items-center bg-zinc-100 rounded-lg px-3 py-2">
                  <MagnifyingGlassIcon className="w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="bg-transparent ml-2 text-sm outline-none placeholder:text-zinc-400"
                  />
                </div>
                <button className="p-2 rounded-lg hover:bg-zinc-100">
                  <BellIcon className="w-5 h-5 text-zinc-600" />
                </button>
                <div className="flex items-center space-x-2 bg-zinc-100 px-3 py-2 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    A
                  </div>
                  <span className="text-sm font-medium text-zinc-700 hidden sm:block">
                    Admin
                  </span>
                </div>
              </div>
            </div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;

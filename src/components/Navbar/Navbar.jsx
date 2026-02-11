import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCartIcon,
  HeartIcon,
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
  HomeIcon,
  InformationCircleIcon,
  PhoneIcon,
  PlusCircleIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";
import { useCart } from "../../contexts/CartContext";
import { useFavorite } from "../../contexts/FavoriteContext";
import { useAuth } from "../../contexts/AuthContext";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { getCartItemsCount } = useCart();
  const { favorites } = useFavorite();
  const { loggedIn, currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const cartCount = getCartItemsCount();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { name: "Home", path: "/", icon: <HomeIcon className="w-5 h-5" /> },
    { name: "Products", path: "/products", icon: null },
    {
      name: "About",
      path: "/about",
      icon: <InformationCircleIcon className="w-5 h-5" />,
    },
    {
      name: "Contact",
      path: "/contact",
      icon: <PhoneIcon className="w-5 h-5" />,
    },
    {
      name: "Add Product",
      path: "/addproduct",
      icon: <PlusCircleIcon className="w-5 h-5" />,
    },
  ];

  return (
    <nav className="glass sticky top-0 z-50 border-b border-zinc-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Navbar */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-white p-2 rounded-lg">
                <ShoppingCartIcon className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold gradient-text">
                Grocery & Vegetables
              </h1>
              <p className="text-xs text-zinc-500">Fresh & Organic</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-4 py-2 rounded-lg text-zinc-700 hover:text-primary hover:bg-primary/5 transition-all font-medium"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-2">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 rounded-lg hover:bg-zinc-100 transition-colors"
              aria-label="Search"
            >
              <MagnifyingGlassIcon className="w-6 h-6 text-zinc-700" />
            </button>

            {/* Favorites */}
            <Link
              to="/favorites"
              className="p-2 rounded-lg hover:bg-zinc-100 transition-colors relative"
              aria-label="Favorites"
            >
              <HeartIcon className="w-6 h-6 text-zinc-700" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="p-2 rounded-lg hover:bg-zinc-100 transition-colors relative"
              aria-label="Shopping Cart"
            >
              <ShoppingCartIcon className="w-6 h-6 text-zinc-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {loggedIn ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-zinc-100 transition-colors">
                  <UserCircleIcon className="w-6 h-6 text-zinc-700" />
                  <span className="hidden md:block text-sm font-medium text-zinc-700">
                    {currentUser?.firstName || "User"}
                  </span>
                </button>

                {/* Dropdown */}
                <div className="hidden group-hover:block absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-zinc-200 py-2">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/recent-orders"
                    className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                  >
                    Recent Orders
                  </Link>
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                  >
                    <ArrowRightOnRectangleIcon className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/signin"
                className="hidden md:block btn-primary text-sm py-2"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-zinc-100 transition-colors"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="w-6 h-6 text-zinc-700" />
              ) : (
                <Bars3Icon className="w-6 h-6 text-zinc-700" />
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <form onSubmit={handleSearch} className="pb-4">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for products..."
                    className="w-full pl-12 pr-4 py-3 border-2 border-zinc-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    autoFocus
                  />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="lg:hidden overflow-hidden bg-white border-t border-zinc-200"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-zinc-50 transition-colors"
                >
                  {link.icon}
                  <span className="font-medium text-zinc-700">{link.name}</span>
                </Link>
              ))}
              {!loggedIn && (
                <Link
                  to="/signin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block btn-primary text-center mt-4"
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

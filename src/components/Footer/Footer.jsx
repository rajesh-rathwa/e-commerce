import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCartIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  YoutubeIcon,
} from "../../utils/SocialIcons";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-zinc-900 to-zinc-800 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-primary p-2 rounded-lg">
                <ShoppingCartIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Grocery & Vegetables</h3>
                <p className="text-sm text-zinc-400">Fresh & Organic</p>
              </div>
            </div>
            <p className="text-zinc-300 text-sm">
              Your trusted online grocery store for fresh, organic products
              delivered right to your doorstep.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-zinc-400 hover:text-primary transition-colors"
              >
                <FacebookIcon className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-zinc-400 hover:text-primary transition-colors"
              >
                <TwitterIcon className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-zinc-400 hover:text-primary transition-colors"
              >
                <InstagramIcon className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-zinc-400 hover:text-primary transition-colors"
              >
                <YoutubeIcon className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/products"
                  className="text-zinc-300 hover:text-primary transition-colors"
                >
                  Shop Now
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-zinc-300 hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-zinc-300 hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/recent-orders"
                  className="text-zinc-300 hover:text-primary transition-colors"
                >
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/vegetables"
                  className="text-zinc-300 hover:text-primary transition-colors"
                >
                  Vegetables
                </Link>
              </li>
              <li>
                <Link
                  to="/fruits"
                  className="text-zinc-300 hover:text-primary transition-colors"
                >
                  Fruits
                </Link>
              </li>
              <li>
                <Link
                  to="/dairy"
                  className="text-zinc-300 hover:text-primary transition-colors"
                >
                  Dairy
                </Link>
              </li>
              <li>
                <Link
                  to="/bakery"
                  className="text-zinc-300 hover:text-primary transition-colors"
                >
                  Bakery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPinIcon className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-zinc-300 text-sm">
                  123 Street, ABC State, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <PhoneIcon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-zinc-300 text-sm">+91 9874563210</span>
              </li>
              <li className="flex items-center space-x-3">
                <EnvelopeIcon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-zinc-300 text-sm">test@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-zinc-400 text-sm">
              © {currentYear} Grocery & Vegetables. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                to="/privacy"
                className="text-zinc-400 hover:text-primary text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-zinc-400 hover:text-primary text-sm transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

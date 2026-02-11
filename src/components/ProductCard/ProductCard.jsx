import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCartIcon, HeartIcon, StarIcon } from "@heroicons/react/24/solid";
import { HeartIcon as HeartOutlineIcon } from "@heroicons/react/24/outline";
import { useCart } from "../../contexts/CartContext";
import { useFavorite } from "../../contexts/FavoriteContext";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorite();

  const inCart = isInCart(product.id);
  const favorite = isFavorite(product.id);

  const handleCartClick = (e) => {
    e.preventDefault();
    if (inCart) {
      removeFromCart(product.id);
    } else {
      addToCart(product);
    }
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    toggleFavorite(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card group"
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-zinc-50">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />

          {/* Favorite Button */}
          <button
            onClick={handleFavoriteClick}
            className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-md hover:bg-white transition-all z-10"
            aria-label="Add to favorites"
          >
            {favorite ? (
              <HeartIcon className="w-5 h-5 text-red-500" />
            ) : (
              <HeartOutlineIcon className="w-5 h-5 text-zinc-400 hover:text-red-500 transition-colors" />
            )}
          </button>

          {/* Badge for discount or new */}
          {product.discount && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              -{product.discount}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          <span className="text-xs font-semibold text-primary uppercase tracking-wide">
            {product.category}
          </span>

          {/* Title */}
          <h3 className="mt-2 text-lg font-semibold text-zinc-900 line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center mt-2 space-x-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(product.rating.rate)
                      ? "text-yellow-400"
                      : "text-zinc-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-zinc-500">
              ({product.rating.count})
            </span>
          </div>

          {/* Price and Cart Button */}
          <div className="mt-4 flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-zinc-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="ml-2 text-sm text-zinc-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleCartClick}
            className={`mt-4 w-full flex items-center justify-center space-x-2 py-3 rounded-lg font-semibold transition-all ${
              inCart
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-primary hover:bg-primary-dark text-white"
            }`}
          >
            <ShoppingCartIcon className="w-5 h-5" />
            <span>{inCart ? "Remove from Cart" : "Add to Cart"}</span>
          </button>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;

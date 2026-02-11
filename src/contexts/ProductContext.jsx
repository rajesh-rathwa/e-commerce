import React, { createContext, useContext, useState, useEffect } from "react";

const ProductContext = createContext();

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProduct must be used within a ProductProvider");
  }
  return context;
};

// Mock product data
const mockProducts = [
  {
    id: 1,
    title: "Fresh Organic Tomatoes",
    price: 3.99,
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500",
    rating: { rate: 4.5, count: 125 },
    description: "Fresh, organic tomatoes from local farms",
  },
  {
    id: 2,
    title: "Green Bell Peppers",
    price: 2.49,
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500",
    rating: { rate: 4.2, count: 89 },
    description: "Crisp and fresh green bell peppers",
  },
  {
    id: 3,
    title: "Fresh Strawberries",
    price: 5.99,
    category: "fruits",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500",
    rating: { rate: 4.8, count: 156 },
    description: "Sweet and juicy strawberries",
  },
  {
    id: 4,
    title: "Organic Apples",
    price: 4.99,
    category: "fruits",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
    rating: { rate: 4.6, count: 203 },
    description: "Crisp organic apples, perfect for snacking",
  },
  {
    id: 5,
    title: "Fresh Milk - 1 Gallon",
    price: 4.49,
    category: "dairy",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500",
    rating: { rate: 4.7, count: 178 },
    description: "Farm fresh whole milk",
  },
  {
    id: 6,
    title: "Organic Eggs - Dozen",
    price: 6.99,
    category: "dairy",
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500",
    rating: { rate: 4.9, count: 234 },
    description: "Free-range organic eggs",
  },
  {
    id: 7,
    title: "Whole Wheat Bread",
    price: 3.49,
    category: "bakery",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
    rating: { rate: 4.3, count: 92 },
    description: "Freshly baked whole wheat bread",
  },
  {
    id: 8,
    title: "Organic Carrots",
    price: 2.99,
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500",
    rating: { rate: 4.4, count: 110 },
    description: "Sweet organic carrots",
  },
  {
    id: 9,
    title: "Green Bell Peppers",
    price: 2.49,
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500",
    rating: { rate: 4.2, count: 89 },
    description: "Crisp and fresh green bell peppers",
  },
];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(mockProducts);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Extract unique categories
    const uniqueCategories = [...new Set(products.map((p) => p.category))];
    setCategories(uniqueCategories);
  }, [products]);

  const getProductById = (id) => {
    return products.find((p) => p.id === parseInt(id));
  };

  const getProductsByCategory = (cat) => {
    if (!cat) return products;
    return products.filter((p) => p.category === cat);
  };

  const searchProducts = (query) => {
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()),
    );
  };

  const addProduct = (productData) => {
    const nextId =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    const newProduct = {
      id: nextId,
      rating: {
        rate: productData?.rating?.rate ?? 4.5,
        count: productData?.rating?.count ?? 1,
      },
      ...productData,
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              rating: {
                rate: updates?.rating?.rate ?? p.rating?.rate ?? 4.5,
                count: updates?.rating?.count ?? p.rating?.count ?? 1,
              },
            }
          : p,
      ),
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const value = {
    products,
    categories,
    category,
    setCategory,
    loading,
    getProductById,
    getProductsByCategory,
    searchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};

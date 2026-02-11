import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  TruckIcon,
  ShieldCheckIcon,
  ClockIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline'
import ProductCard from '../../components/ProductCard/ProductCard'
import { useProduct } from '../../contexts/ProductContext'

const Home = () => {
  const { products } = useProduct()
  const featuredProducts = products.slice(0, 4)

  const features = [
    {
      icon: <TruckIcon className="w-8 h-8" />,
      title: 'Free Delivery',
      description: 'On orders over $50'
    },
    {
      icon: <ShieldCheckIcon className="w-8 h-8" />,
      title: '100% Secure',
      description: 'Payment protection'
    },
    {
      icon: <ClockIcon className="w-8 h-8" />,
      title: 'Fast Delivery',
      description: 'Same day delivery'
    },
    {
      icon: <CurrencyDollarIcon className="w-8 h-8" />,
      title: 'Best Prices',
      description: 'Quality at low cost'
    }
  ]

  const categories = [
    {
      name: 'Vegetables',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500',
      link: '/vegetables'
    },
    {
      name: 'Fruits',
      image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=500',
      link: '/fruits'
    },
    {
      name: 'Dairy',
      image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=500',
      link: '/dairy'
    },
    {
      name: 'Bakery',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
      link: '/bakery'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-white to-accent/10 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold text-zinc-900 leading-tight">
                Fresh & Organic
                <span className="block gradient-text mt-2">
                  Groceries Delivered
                </span>
              </h1>
              <p className="mt-6 text-xl text-zinc-600">
                Shop from India's first comprehensive online grocery store. Get fresh vegetables, fruits, and daily essentials delivered to your doorstep.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/products" className="btn-primary">
                  Shop Now
                </Link>
                <Link to="/about" className="btn-outline">
                  Learn More
                </Link>
              </div>
              
              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6">
                <div>
                  <h3 className="text-3xl font-bold text-primary">20K+</h3>
                  <p className="text-sm text-zinc-600">Products</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary">1000+</h3>
                  <p className="text-sm text-zinc-600">Brands</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary">4M+</h3>
                  <p className="text-sm text-zinc-600">Customers</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
                  alt="Fresh Groceries"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <TruckIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-600">Free Delivery</p>
                    <p className="font-bold text-zinc-900">On orders over $50</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-zinc-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-xl text-zinc-600">
              Browse through our wide range of fresh products
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={category.link}
                  className="block group"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-bold">{category.name}</h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-zinc-900 mb-2">
                Featured Products
              </h2>
              <p className="text-xl text-zinc-600">
                Handpicked for quality and freshness
              </p>
            </div>
            <Link to="/products" className="btn-outline hidden md:inline-flex">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link to="/products" className="btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials or Bank Offers Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-zinc-900 mb-4">
              Special Bank Offers
            </h2>
            <p className="text-xl text-zinc-600">
              Save more with exclusive bank deals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card p-6 text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CurrencyDollarIcon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 mb-2">
                  Bank Offer {i}
                </h3>
                <p className="text-zinc-600 mb-4">
                  Get up to 10% cashback on select banks
                </p>
                <button className="text-primary font-semibold hover:underline">
                  Learn More →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

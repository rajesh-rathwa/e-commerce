import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold text-zinc-900 mb-6">
            About <span className="gradient-text">Our Store</span>
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-zinc-600 mb-8">
              Welcome to Grocery & Vegetables - India's first comprehensive online megastore for fresh, organic groceries and daily essentials.
            </p>

            <h2 className="text-3xl font-bold text-zinc-900 mt-12 mb-4">Our Mission</h2>
            <p className="text-zinc-700 leading-relaxed">
              Did you ever imagine that the freshest of fruits and vegetables, top quality pulses and food grains, dairy products and hundreds of branded items could be handpicked and delivered to your home, all at the click of a button? We bring a whopping 20,000+ products with more than 1000 brands to over 4 million happy customers.
            </p>

            <h2 className="text-3xl font-bold text-zinc-900 mt-12 mb-4">What We Offer</h2>
            <ul className="space-y-4 text-zinc-700">
              <li>✓ Fresh organic vegetables and fruits from local farms</li>
              <li>✓ Premium quality dairy products</li>
              <li>✓ Wide range of grocery items</li>
              <li>✓ Bakery and confectionery</li>
              <li>✓ 100% quality guarantee</li>
            </ul>

            <h2 className="text-3xl font-bold text-zinc-900 mt-12 mb-4">Delivery Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-primary mb-2">Slotted Delivery</h3>
                <p className="text-zinc-600">Pick the most convenient delivery slot from early morning to late night.</p>
              </div>
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-primary mb-2">Express Delivery</h3>
                <p className="text-zinc-600">Get your orders delivered in 90 minutes in select cities.</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-zinc-900 mt-12 mb-4">Why Choose Us?</h2>
            <p className="text-zinc-700 leading-relaxed">
              We believe in providing the highest level of customer service and are continuously innovating to meet customer expectations. Our On-time Guarantee ensures we refund 10% of the bill value if delivery is delayed. For orders above Rs. 1000, we provide free delivery.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About

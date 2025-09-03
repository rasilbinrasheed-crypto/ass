"use client";

import { products } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";
import { GradientButton } from "@/components/ui/gradient-button";
import { GradientText } from "@/components/ui/gradient-text";
import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, Truck, Headphones } from "lucide-react";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/20 via-purple-500/20 to-indigo-500/20" />
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Welcome to{" "}
              <GradientText className="text-4xl md:text-6xl lg:text-7xl">
                Gradient Magic
              </GradientText>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover premium tech products with stunning gradient designs. 
              Experience the future of technology today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <GradientButton size="lg" className="group">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </GradientButton>
              <GradientButton variant="secondary" size="lg">
                Explore Collection
              </GradientButton>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-r from-fuchsia-500 to-purple-500 rounded-xl opacity-20"
          />
          <motion.div
            animate={{ 
              y: [0, 20, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-32 right-16 w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-20"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <GradientText>GradientStore</GradientText>?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Experience premium quality with unmatched service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Premium Quality",
                description: "Every product is carefully selected and tested for quality"
              },
              {
                icon: Truck,
                title: "Fast Shipping",
                description: "Free shipping on orders above ₹999 with quick delivery"
              },
              {
                icon: Headphones,
                title: "24/7 Support",
                description: "Round-the-clock customer support for all your needs"
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-8 bg-white dark:bg-gray-950 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 rounded-2xl mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">
                  <GradientText>{feature.title}</GradientText>
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <GradientText>Featured Products</GradientText>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Discover our handpicked selection of premium tech
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.slice(0, 8).map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product}
                index={index}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <GradientButton size="lg">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </GradientButton>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to Experience Gradient Magic?
            </h2>
            <p className="text-xl text-purple-100">
              Join thousands of satisfied customers and transform your tech experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GradientButton 
                variant="secondary" 
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100"
              >
                Start Shopping
              </GradientButton>
              <GradientButton 
                size="lg"
                className="bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30"
              >
                Learn More
              </GradientButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
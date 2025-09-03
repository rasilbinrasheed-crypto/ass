"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { XCircle, ArrowLeft, ShoppingCart, RefreshCw } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { GradientText } from "@/components/ui/gradient-text";

export default function CancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-pink-50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-pink-900/20 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cancel Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mb-6">
            <XCircle className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <GradientText variant="accent">Payment Cancelled</GradientText>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Your payment was cancelled and no charges were made to your card. Your cart items are still saved.
          </p>
        </motion.div>

        {/* Information Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-950 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-800 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold mb-4">
                <GradientText>What Happened?</GradientText>
              </h2>
              <div className="space-y-3 text-gray-600 dark:text-gray-300">
                <p>
                  Your payment was cancelled before completion. This could happen for several reasons:
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>You clicked the back button or closed the payment window</li>
                  <li>Your session timed out</li>
                  <li>You decided to review your order again</li>
                  <li>Technical issues occurred during payment</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-4">
                <GradientText variant="secondary">Your Cart is Safe</GradientText>
              </h2>
              <div className="space-y-3 text-gray-600 dark:text-gray-300">
                <p>
                  Don't worry! All your selected items are still in your shopping cart and ready for checkout.
                </p>
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-4 rounded-lg">
                  <p className="text-blue-700 dark:text-blue-300 text-sm font-medium">
                    💡 Tip: Your cart is automatically saved, so you can come back anytime to complete your purchase.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why Choose Us Again */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-950 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-800 mb-8"
        >
          <h2 className="text-xl font-bold mb-6 text-center">
            <GradientText variant="accent">Why Complete Your Purchase?</GradientText>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Secure Payments",
                description: "256-bit SSL encryption and Stripe's secure checkout",
                icon: "🔒"
              },
              {
                title: "Fast Shipping",
                description: "Free shipping on orders above ₹999",
                icon: "🚚"
              },
              {
                title: "Easy Returns",
                description: "30-day hassle-free return policy",
                icon: "↩️"
              }
            ].map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="text-2xl mb-3">{benefit.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Link href="/cart">
            <GradientButton size="lg" className="group">
              <ShoppingCart className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Return to Cart
            </GradientButton>
          </Link>
          <Link href="/">
            <GradientButton variant="secondary" size="lg" className="group">
              <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              Continue Shopping
            </GradientButton>
          </Link>
        </motion.div>

        {/* Special Offer for Reconsideration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 rounded-2xl p-8 text-center text-white"
        >
          <h2 className="text-2xl font-bold mb-4">
            Complete Your Purchase & Save! 💸
          </h2>
          <p className="text-lg mb-6 text-pink-100">
            Use code <span className="font-mono font-bold">SAVE5</span> at checkout to get ₹50 off your order!
          </p>
          <Link href="/cart">
            <GradientButton 
              variant="secondary"
              size="lg"
              className="bg-white text-pink-600 hover:bg-gray-100 group"
            >
              <RefreshCw className="mr-2 h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
              Try Again with Discount
            </GradientButton>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
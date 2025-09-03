"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Package, Truck, ArrowRight, Download, Mail } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { GradientText } from "@/components/ui/gradient-text";
import { useCartStore } from "@/lib/cart-store";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [orderNumber] = useState(() => Math.random().toString(36).substr(2, 9).toUpperCase());
  const { clearCart } = useCartStore();

  useEffect(() => {
    if (sessionId) {
      // Clear the cart after successful payment
      clearCart();
    }
  }, [sessionId, clearCart]);

  const steps = [
    {
      icon: CheckCircle,
      title: "Order Confirmed",
      description: "Your payment has been processed successfully",
      completed: true
    },
    {
      icon: Package,
      title: "Processing",
      description: "We're preparing your items for shipment",
      completed: false
    },
    {
      icon: Truck,
      title: "Shipped",
      description: "Your order is on its way to you",
      completed: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-green-900/20 dark:via-emerald-900/20 dark:to-teal-900/20 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-6">
            <CheckCircle className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <GradientText variant="secondary">Order Successful!</GradientText>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Thank you for your purchase! Your order has been confirmed and is being processed.
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-950 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-800 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold mb-4">
                <GradientText>Order Details</GradientText>
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Order Number:</span>
                  <span className="font-semibold">#{orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Payment Status:</span>
                  <span className="font-semibold text-green-600">Paid</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Estimated Delivery:</span>
                  <span className="font-semibold">3-5 Business Days</span>
                </div>
                {sessionId && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Session ID:</span>
                    <span className="font-mono text-xs text-gray-500">
                      {sessionId.substring(0, 20)}...
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-4">
                <GradientText variant="accent">Next Steps</GradientText>
              </h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <div className="font-medium">Confirmation Email</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      Check your inbox for order confirmation
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Download className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <div className="font-medium">Download Receipt</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      Available in your account dashboard
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-950 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-800 mb-8"
        >
          <h2 className="text-xl font-bold mb-6">
            <GradientText>Order Progress</GradientText>
          </h2>
          <div className="relative">
            {steps.map((step, index) => (
              <div key={step.title} className="flex items-start space-x-4 pb-8 last:pb-0">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  step.completed 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                    : 'bg-gray-200 dark:bg-gray-800 text-gray-400'
                }`}>
                  <step.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold ${
                    step.completed 
                      ? 'text-green-600 dark:text-green-400' 
                      : 'text-gray-900 dark:text-white'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`absolute left-5 top-10 w-0.5 h-8 ${
                    step.completed ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-800'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/">
            <GradientButton size="lg" className="group">
              Continue Shopping
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </GradientButton>
          </Link>
          <GradientButton variant="secondary" size="lg">
            Track Your Order
          </GradientButton>
        </motion.div>

        {/* Special Offer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 rounded-2xl p-8 text-center text-white"
        >
          <h2 className="text-2xl font-bold mb-4">
            Thank you for choosing GradientStore! 🎉
          </h2>
          <p className="text-lg mb-6 text-purple-100">
            Get 10% off your next order with code: <span className="font-mono font-bold">GRADIENT10</span>
          </p>
          <GradientButton 
            variant="secondary"
            size="lg"
            className="bg-white text-purple-600 hover:bg-gray-100"
          >
            Save This Code
          </GradientButton>
        </motion.div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-green-900/20 dark:via-emerald-900/20 dark:to-teal-900/20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { GradientCard } from "@/components/ui/gradient-card";
import { GradientButton } from "@/components/ui/gradient-button";
import { useCartStore } from "@/lib/cart-store";
import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/products/${product.slug}`}>
        <GradientCard className="group cursor-pointer h-full">
          <div className="aspect-square relative mb-4 overflow-hidden rounded-lg bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-full px-2 py-1">
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium">4.8</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                {product.description}
              </p>
            </div>

            {/* Features */}
            {product.features && (
              <div className="flex flex-wrap gap-1">
                {product.features.slice(0, 2).map((feature) => (
                  <span
                    key={feature}
                    className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <div className="text-xl font-bold bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                {formatPrice(product.price)}
              </div>
              <GradientButton
                size="sm"
                onClick={handleAddToCart}
                className="group-hover:shadow-lg transition-shadow"
              >
                <ShoppingCart className="h-4 w-4 mr-1" />
                Add
              </GradientButton>
            </div>
          </div>
        </GradientCard>
      </Link>
    </motion.div>
  );
}
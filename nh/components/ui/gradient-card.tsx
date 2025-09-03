"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GradientCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "accent";
  hover?: boolean;
}

export function GradientCard({ 
  children, 
  className, 
  variant = "primary",
  hover = true 
}: GradientCardProps) {
  const gradients = {
    primary: "from-fuchsia-500 via-purple-500 to-indigo-500",
    secondary: "from-cyan-500 via-sky-500 to-blue-600",
    accent: "from-rose-500 via-pink-500 to-orange-400"
  };

  const content = (
    <div className={cn(
      "relative rounded-xl p-[1px] bg-gradient-to-r",
      gradients[variant]
    )}>
      <div className={cn(
        "rounded-xl bg-white dark:bg-gray-950 p-6",
        className
      )}>
        {children}
      </div>
    </div>
  );

  if (hover) {
    return (
      <motion.div
        whileHover={{ 
          y: -4, 
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" 
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
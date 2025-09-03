import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "accent";
}

export function GradientText({ 
  children, 
  className, 
  variant = "primary" 
}: GradientTextProps) {
  const gradients = {
    primary: "from-fuchsia-500 via-purple-500 to-indigo-500",
    secondary: "from-cyan-500 via-sky-500 to-blue-600",
    accent: "from-rose-500 via-pink-500 to-orange-400"
  };

  return (
    <span className={cn(
      "bg-gradient-to-r bg-clip-text text-transparent font-bold",
      gradients[variant],
      className
    )}>
      {children}
    </span>
  );
}
import Link from "next/link";
import { GradientText } from "@/components/ui/gradient-text";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 rounded-lg"></div>
              <GradientText className="text-xl font-bold">
                GradientStore
              </GradientText>
            </div>
            <p className="text-gray-400">
              Premium tech products with gradient magic. Experience the future of technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">
              <GradientText variant="secondary">Quick Links</GradientText>
            </h3>
            <ul className="space-y-2">
              {["Home", "Products", "About", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">
              <GradientText variant="accent">Categories</GradientText>
            </h3>
            <ul className="space-y-2">
              {["Audio", "Wearables", "Gaming", "Photography"].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">
              <GradientText>Support</GradientText>
            </h3>
            <ul className="space-y-2">
              {["Help Center", "Returns", "Shipping", "Privacy"].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400">
            © 2024 GradientStore. All rights reserved. Built with gradient magic ✨
          </p>
        </div>
      </div>
    </footer>
  );
}
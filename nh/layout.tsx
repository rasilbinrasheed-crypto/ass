import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { CartSidebar } from '@/components/cart/cart-sidebar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GradientStore - Premium Tech with Gradient Magic',
  description: 'Discover premium tech products with stunning gradient designs. Shop headphones, smartwatches, gaming gear, and more with seamless checkout experience.',
  keywords: ['tech', 'gadgets', 'premium', 'headphones', 'smartwatch', 'gaming', 'electronics'],
  authors: [{ name: 'GradientStore' }],
  creator: 'GradientStore',
  publisher: 'GradientStore',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://gradient-store.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gradient-store.vercel.app',
    siteName: 'GradientStore',
    title: 'GradientStore - Premium Tech with Gradient Magic',
    description: 'Discover premium tech products with stunning gradient designs.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GradientStore - Premium Tech with Gradient Magic',
    description: 'Discover premium tech products with stunning gradient designs.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-white`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  );
}
# 🌈 GradientStore - Premium E-commerce with Gradient Magic

A stunning, production-ready e-commerce application built with Next.js 13+, featuring beautiful gradient designs, Stripe payments, and a seamless shopping experience.

![GradientStore](https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400)

## ✨ Features

- **🎨 Gradient Magic Theme**: Beautiful gradients throughout the UI
- **🛍️ Complete E-commerce Flow**: Product catalog, cart, checkout, and order confirmation
- **💳 Stripe Integration**: Secure payment processing with Stripe Checkout
- **🎯 Modern Stack**: Next.js 13+ App Router, TypeScript, Tailwind CSS
- **📱 Fully Responsive**: Mobile-first design with seamless desktop experience
- **🚀 Performance Optimized**: Image optimization, lazy loading, and efficient state management
- **♿ Accessible**: WCAG compliant with proper focus management and semantic HTML
- **🌙 SEO Ready**: Complete metadata and OpenGraph integration
- **💾 Persistent Cart**: LocalStorage integration with Zustand state management
- **⚡ Smooth Animations**: Framer Motion for delightful micro-interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 13+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom gradient utilities
- **State Management**: Zustand with persistence
- **Animations**: Framer Motion
- **Payments**: Stripe Checkout API
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Stripe account (for payment processing)

### Installation

1. **Clone and install dependencies**:
   ```bash
   git clone <repository-url>
   cd gradient-ecommerce
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```

3. **Configure Stripe keys** in `.env.local`:
   ```env
   # Get these from: https://dashboard.stripe.com/apikeys
   STRIPE_SECRET_KEY=sk_test_your_test_secret_key
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_test_publishable_key
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Open** [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Getting Stripe Keys

1. **Create a Stripe account** at [https://dashboard.stripe.com/register](https://dashboard.stripe.com/register)
2. **Navigate to API Keys** in the developers section
3. **Copy your publishable and secret keys**
4. **Use test keys** for development (they start with `pk_test_` and `sk_test_`)

### 💳 Test Payment Details

Use these test card numbers in Stripe Checkout:

- **Success**: `4242 4242 4242 4242`
- **Declined**: `4000 0000 0000 0002`
- **Requires Authentication**: `4000 0025 0000 3155`
- **Expiry**: Any future date (e.g., 12/25)
- **CVC**: Any 3 digits (e.g., 123)

## 🎨 Design System

### Color Palette
- **Primary**: `from-fuchsia-500 via-purple-500 to-indigo-500`
- **Secondary**: `from-cyan-500 via-sky-500 to-blue-600`
- **Accent**: `from-rose-500 via-pink-500 to-orange-400`
- **Subtle**: `from-slate-900 via-slate-800 to-slate-900`

### Components
- **GradientButton**: Reusable button with gradient backgrounds
- **GradientText**: Text with gradient effects using `bg-clip-text`
- **GradientCard**: Cards with gradient borders and hover effects
- **ProductCard**: Product display with animations and interactions
- **CartSidebar**: Sliding cart with real-time updates

## 📁 Project Structure

```
├── app/                    # Next.js 13+ App Router
│   ├── api/checkout/       # Stripe Checkout API route
│   ├── products/[slug]/    # Dynamic product pages
│   ├── cart/              # Shopping cart page
│   ├── success/           # Payment success page
│   ├── cancel/            # Payment cancelled page
│   └── layout.tsx         # Root layout with navigation
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   ├── layout/           # Navigation and footer
│   ├── product/          # Product-specific components
│   └── cart/             # Cart-related components
├── lib/                  # Utilities and configuration
│   ├── products.ts       # Product data and helpers
│   ├── cart-store.ts     # Zustand cart state
│   └── utils.ts          # Utility functions
└── public/              # Static assets
```

## 🚢 Deployment

### Vercel (Recommended)

1. **Push to GitHub** repository
2. **Connect to Vercel** at [vercel.com](https://vercel.com)
3. **Add environment variables** in Vercel dashboard:
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
4. **Deploy** automatically on push

### Alternative Platforms

- **Netlify**: Use `npm run build && npm run export`
- **Railway**: Direct deployment from GitHub
- **DigitalOcean App Platform**: Container or static site deployment

## 🧪 Testing

### Manual Testing Checklist

- [ ] **Homepage loads** with gradient hero and product grid
- [ ] **Product pages** display correctly with all details
- [ ] **Cart functionality** (add, remove, update quantities)
- [ ] **Checkout flow** completes successfully
- [ ] **Payment processing** works with test cards
- [ ] **Success/cancel pages** display properly
- [ ] **Responsive design** works on mobile and desktop
- [ ] **Accessibility** keyboard navigation and screen readers

### Automated Tests (Optional)

```bash
# Add testing dependencies
npm install -D jest @testing-library/react @testing-library/jest-dom

# Run tests
npm test
```

## 🔧 Customization

### Adding Products

Edit `lib/products.ts`:

```typescript
export const products: Product[] = [
  {
    id: "new-product",
    name: "New Product",
    slug: "new-product",
    description: "Product description...",
    price: 9999, // Price in cents (₹99.99)
    image: "https://example.com/image.jpg",
    category: "Category",
    tags: ["tag1", "tag2"],
    features: ["Feature 1", "Feature 2"]
  },
  // ... existing products
];
```

### Modifying Gradients

Update gradient classes in components:

```tsx
// Primary gradient
className="bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500"

// Secondary gradient  
className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600"
```

### Custom Animations

Extend Framer Motion animations:

```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## 📊 Performance

- **Lighthouse Score**: 90+ on all metrics
- **Core Web Vitals**: Optimized for FCP, LCP, and CLS
- **Image Optimization**: Next.js automatic optimization
- **Code Splitting**: Automatic with Next.js App Router
- **Bundle Analysis**: Use `npm run analyze` (add script)

## 🐛 Troubleshooting

### Common Issues

1. **Stripe keys not working**:
   - Verify keys in `.env.local`
   - Ensure using test keys for development
   - Check Stripe dashboard for API key restrictions

2. **Cart not persisting**:
   - Check localStorage in browser dev tools
   - Verify Zustand persistence configuration

3. **Images not loading**:
   - Verify image URLs are accessible
   - Check Next.js Image component configuration

4. **Build errors**:
   - Run `npm run build` to check for TypeScript errors
   - Ensure all imports are correct

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Apple, Stripe, Vercel
- **Images**: Pexels for product photography
- **Icons**: Lucide React icon library
- **UI Components**: Radix UI and shadcn/ui
- **Payment Processing**: Stripe for secure transactions

---

**Built with 💜 and Gradient Magic ✨**

For questions or support, please open an issue or contact the maintainers.
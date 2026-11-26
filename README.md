<div align="center">

# 🛍️ Shopora

### A modern, full-featured e-commerce storefront built with React 19, Tailwind CSS v4, and GSAP

Inspired by **Amazon** and **Flipkart** — built entirely on the frontend with localStorage persistence.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)](https://gsap.com/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

[![GitHub stars](https://img.shields.io/github/stars/Ashish22Gupta/shopora-ecommerce?style=social)](https://github.com/Ashish22Gupta/shopora-ecommerce/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Ashish22Gupta/shopora-ecommerce?style=social)](https://github.com/Ashish22Gupta/shopora-ecommerce/network/members)
[![GitHub last commit](https://img.shields.io/github/last-commit/Ashish22Gupta/shopora-ecommerce)](https://github.com/Ashish22Gupta/shopora-ecommerce/commits/main)

</div>

---

## 📸 Screenshots

> **Coming soon** — add your own screenshots in `public/screenshots/` and uncomment the code below:

<!--
### 🏠 Homepage
![Homepage](./public/screenshots/homepage.png)

### 🛒 Product Grid & Filters
![Products](./public/screenshots/products.png)

### 📦 Product Details
![Product Details](./public/screenshots/product-details.png)

### 🛍️ Cart & Checkout
![Cart](./public/screenshots/cart.png)

### 🔐 Admin Dashboard
![Admin](./public/screenshots/admin.png)

### 🌙 Dark Mode
![Dark Mode](./public/screenshots/dark-mode.png)

### 🔁 Return Requests (Admin)
![Admin Returns](./public/screenshots/admin-returns.png)
-->

---

## ✨ Features

### 🛍️ Customer-Facing Storefront

- **🏠 Homepage** — GSAP-powered hero carousel, category tiles, deals of the day, featured products, recently viewed
- **📦 Product Catalog** — Grid + filters (category, price range, rating, in-stock, on-sale) + sort dropdown
- **🔍 Live Search** — Instant suggestions dropdown (products + categories) with keyboard navigation
- **⌘K Command Palette** — Quick access with `Ctrl+K` / `Cmd+K`
- **📄 Product Details** — Multi-image gallery with zoom, quantity selector, related products
- **⭐ Reviews** — Star ratings + user-submitted reviews with average scoring
- **❤️ Wishlist** — Save products, add to cart from wishlist
- **⚖️ Compare** — Side-by-side comparison of up to 3 products with auto-best badges
- **🛍️ Cart Drawer** — Slide-in cart from any page with smooth GSAP animation
- **💳 3-Step Checkout** — Shipping → Payment → Review
- **📦 Order History** — Track orders, cancel pending orders, live status timeline
- **🎟️ Coupon Codes** — Apply discount codes (percentage / flat / free shipping)
- **🔁 Return & Replacement** — Request returns or replacements within 7 days of delivery
- **🌙 Dark Mode** — Toggle with GSAP sun/moon animation
- **📱 Fully Responsive** — Mobile slide-in menu, adaptive layouts, custom scrollbars
- **🎨 GSAP Animations** — Every page has smooth micro-interactions

### 🔁 Return & Replacement Flow (New)

- **7-day window** — Customer can request a return/replacement only after delivery and within 7 days of `deliveredAt`
- **Two request types** — **Return & Refund** (money back) or **Replacement** (new item) — both available for Card and COD orders after delivery
- **Multi-item support** — Select one or many items from the same order; single-item orders auto-select the only item
- **Reason tracking** — Categorized reasons for returns vs replacements
- **Refund method** — Original payment method or store credit (with 5% bonus) — for Return requests
- **Status workflow** — `Pending Review → Approved → Received → Completed` (or `Rejected` / `Cancelled`)
- **Duplicate prevention** — A pending/approved/received request blocks new submissions for the same order
- **Retry after rejection** — If admin rejects the request, customer can submit a new request (within window) with the previous rejection reason shown at the top of the form
- **Cancel request** — Customer can cancel a Pending request anytime
- **Banner system** — Blue banner for active/completed, **red banner** with admin's rejection reason for rejected requests
- **Expiry indicator** — Live "X days left" counter on the return form

### 🔐 Admin Panel

- **🔒 Protected Routes** — Admin-only access with role-based auth
- **📊 Dashboard** — Stats cards, revenue chart (Recharts), category distribution
- **📦 Product CRUD** — Add, edit, delete products with modal forms
- **🎟️ Coupon Management** — Create, enable/disable, delete discount codes
- **🔁 Return Requests** — Review, approve, reject, mark received, mark completed
  - **Rejection modal** — Admin must provide a reason when rejecting (shown to customer)
  - **Status filters** — Filter by Pending Review / Approved / Received / Completed / Rejected / Cancelled
  - **Item preview** — See thumbnails of the exact items being returned
  - **Customer notes** — View the customer's original message
- **🔄 Reset Products** — Restore default product list with one click

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v20.19+ or v22.12+
- **npm** or **yarn** or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/Ashish22Gupta/shopora-ecommerce.git

# Navigate into the project
cd shopora-ecommerce

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser. 🎉

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## 🔑 Demo Credentials

| Role | Email | Password | Access |
|------|-------|----------|--------|
| 🛒 **Customer** | `demo@shopora.com` | `demo123` | Store, cart, orders, wishlist |
| 🔐 **Admin** | `admin@shopora.com` | `admin123` | Everything + admin panel |

### 🔒 Admin Access

The admin panel is **not linked** from the store — you must know the URL:

```
http://localhost:5173/admin/login
```

> Non-admins visiting `/admin` are automatically redirected to `/admin/login`.

---

## 🎟️ Coupon Codes

Try these at checkout (cart page → coupon input):

| Code | Type | Value | What it does |
|------|------|-------|--------------|
| `SAVE10` | Percent | 10% | 10% off your order |
| `SAVE20` | Percent | 20% | 20% off your order |
| `FLAT50` | Flat | $50 | $50 off (capped at subtotal) |
| `FREESHIP` | Shipping | — | Free shipping regardless of cart total |

**Admins** can create more at `/admin/coupons`.

---

## 🛠️ Tech Stack

| Tech | Version | Purpose |
|------|---------|---------|
| **React** | 19 | UI framework |
| **Vite** | 8 | Lightning-fast build tool |
| **Tailwind CSS** | v4 | Utility-first styling |
| **React Router** | 7 | Client-side routing |
| **GSAP** | 3 | Premium animations |
| **Recharts** | 3 | Admin analytics charts |
| **PostCSS** | 8 | CSS transformations |
| **ESLint** | 10 | Code quality |

### Architecture Highlights

- **12 React Contexts** for global state (Cart, Auth, Products, Orders, Reviews, Coupons, Wishlist, Compare, Recently Viewed, Theme, Toast)
- **localStorage persistence** — Cart, orders, wishlist, reviews, coupons all survive page reloads
- **Zero backend** — fully self-contained frontend demo
- **GSAP `context()` + `clearProps`** — React 19 StrictMode safe animations

---

## 📁 Project Structure

```
shopora-ecommerce/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          # 24 reusable components
│   │   ├── AddProductModal.jsx
│   │   ├── AnnouncementBar.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── CommandPalette.jsx
│   │   ├── CompareBar.jsx
│   │   ├── EditProductModal.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── Icon.jsx
│   │   ├── ImageGallery.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── OrderTimeline.jsx
│   │   ├── PageTransition.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── ProductSkeleton.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── ReturnEligibleItems.jsx
│   │   ├── ReviewForm.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── Toast.jsx
│   ├── context/             # 12 React contexts
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── CompareContext.jsx
│   │   ├── CouponContext.jsx
│   │   ├── OrderContext.jsx
│   │   ├── ProductContext.jsx
│   │   ├── RecentlyViewedContext.jsx
│   │   ├── ReviewContext.jsx
│   │   ├── ThemeContext.jsx
│   │   ├── ToastContext.jsx
│   │   └── WishlistContext.jsx
│   ├── data/
│   │   └── products.js      # 20 mock products
│   ├── layouts/
│   │   └── MainLayout.jsx   # Header + Footer + Outlet
│   ├── pages/               # 24 route pages
│   │   ├── About.jsx
│   │   ├── AdminCoupons.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── AdminReturns.jsx          # NEW: admin return requests
│   │   ├── Careers.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Compare.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   ├── OrderDetails.jsx
│   │   ├── OrderSuccess.jsx
│   │   ├── Orders.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Products.jsx
│   │   ├── Profile.jsx
│   │   ├── Register.jsx
│   │   ├── ReturnRequest.jsx         # NEW: customer return form
│   │   ├── Returns.jsx
│   │   ├── Shipping.jsx
│   │   └── Wishlist.jsx
│   ├── App.jsx              # Routes + Providers
│   ├── index.css            # Tailwind + custom scrollbar
│   └── main.jsx             # Entry point
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## 🗺️ Routes Map

| Route | Page | Access |
|-------|------|--------|
| `/` | Homepage | Public |
| `/products` | All Products | Public |
| `/products/:id` | Product Details | Public |
| `/cart` | Full Cart | Public |
| `/checkout` | 3-step Checkout | Public |
| `/order-success/:id` | Order Confirmation | Public |
| `/orders` | Order History | Public |
| `/orders/:id` | Order Details | Public |
| `/wishlist` | Wishlist | Public |
| `/compare` | Compare Products | Public |
| `/login` | Customer Login | Public |
| `/register` | Register | Public |
| `/profile` | User Profile | Signed In |
| `/contact` | Contact Us | Public |
| `/returns` | Returns & Refunds | Public |
| `/shipping` | Shipping Info | Public |
| `/about` | About Us | Public |
| `/careers` | Careers | Public |
| `/admin` | Admin Dashboard | 🔒 Admin |
| `/admin/coupons` | Coupon Management | 🔒 Admin |
| `/admin/login` | Admin Login (hidden) | Public |
| `*` | 404 Not Found | Public |

---

## 🎯 Key Highlights

### 🎨 GSAP Animation Examples

- **Hero carousel** — Smooth cross-fade with staggered text reveal
- **Cart drawer** — Slide-in from right with backdrop fade
- **Page transitions** — Fade + slide on every route change
- **Product grid** — Staggered entrance animation
- **Theme toggle** — Sun/moon rotate + fade transition
- **Modal dialogs** — Scale + fade entrance with `back.out(1.7)`
- **Toasts** — Slide-in from right with bounce

### 💾 State Persistence

All state lives in `localStorage` so the app **feels like a real store**:

| Key | Stores |
|-----|--------|
| `cartItems` | Shopping cart items |
| `cartCoupon` | Currently applied coupon |
| `orders` | Order history |
| `wishlist` | Wishlisted product IDs |
| `reviews` | User-submitted reviews |
| `recentlyViewed` | Last 8 viewed products |
| `products` | Products (admin edits persist) |
| `coupons` | Custom coupons |
| `user` | Logged-in user |
| `theme` | Dark/light preference |

### 🔐 Authentication (Mock)

- **Role-based** — `admin` vs `customer`
- **Protected routes** — `<ProtectedRoute>` wraps admin-only pages
- **Session persistence** — User stays logged in across reloads
- **Hidden admin URL** — Not discoverable from the storefront

> ⚠️ **Note:** This is **frontend-only mock auth** for demo purposes. Production would need a backend with JWT, hashed passwords, and server-side validation.

---

## 🚦 Roadmap

- [x] Full storefront (home, products, details)
- [x] Shopping cart + coupons
- [x] Multi-step checkout
- [x] Order history
- [x] Wishlist + compare
- [x] Product reviews
- [x] Admin dashboard + auth
- [x] Dark mode
- [x] GSAP animations
- [x] Mobile responsive
- [ ] **Backend** — Express + MongoDB
- [ ] **Real auth** — JWT + bcrypt
- [ ] **Payments** — Stripe integration
- [ ] **Image uploads** — Cloudinary
- [ ] **PWA** — Installable mobile app
- [ ] **Multi-language** — i18n
- [ ] **Email notifications** — Order updates
- [ ] **Live ratings** — Auto-calculated from user reviews

---

## 🤝 Contributing

This is a personal learning project, but suggestions and PRs are welcome!

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 🙏 Acknowledgments

- 🖼️ Product images from [Unsplash](https://unsplash.com/)
- 🎨 Icons from [Heroicons](https://heroicons.com/)
- ⚡ Built with [Vite](https://vitejs.dev/)
- 💚 Inspired by the UX of [Amazon](https://amazon.com) and [Flipkart](https://flipkart.com)

---

## 📬 Connect

<div align="center">

**Ashish Gupta**

[![GitHub](https://img.shields.io/badge/GitHub-Ashish22Gupta-181717?logo=github)](https://github.com/Ashish22Gupta)
[![Email](https://img.shields.io/badge/Email-gupta.ashish.connect@gmail.com-EA4335?logo=gmail&logoColor=white)](mailto:gupta.ashish.connect@gmail.com)

</div>

---

<div align="center">

### ⭐ If you found this project helpful, please give it a star!

**Built with ❤️ by Ashish Gupta**

© 2026 Shopora. All rights reserved.

</div>

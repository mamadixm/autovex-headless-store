<div align="center">

# AutoVex — Headless Automotive Parts E-Commerce Platform

**Modern, SSR-enabled Headless Automotive Storefront built with Next.js App Router, React, TypeScript, Tailwind CSS, Zustand & Decoupled REST API Integration**

[![Next.js 15+ App Router](https://img.shields.io/badge/Next.js-15%2B%20App%20Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-State%20Management-443E38?style=for-the-badge)](https://zustand-demo.pmnd.rs/)
[![REST API](https://img.shields.io/badge/REST_API-Headless%20WooCommerce-10B981?style=for-the-badge&logo=woocommerce&logoColor=white)](https://woocommerce.github.io/woocommerce-rest-api-docs/)

[English Documentation](#english-documentation) • [معرفی پروژه به فارسی](#معرفی-پروژه-به-فارسی)

</div>

---

## English Documentation

### Overview

**AutoVex** is a full-featured headless automotive parts e-commerce storefront engineered with **Next.js App Router**, **React**, **TypeScript**, and **Tailwind CSS**, integrated with a decoupled **WordPress / WooCommerce REST API** backend. Designed with an RTL-first user experience, persistent client state synchronization, and real-time inventory safeguards, AutoVex separates frontend storefront performance from backend commerce management.

---

### Key Engineering Features

- **Smart Vehicle Fitment (Garage Selector):**
  - Persistent vehicle selection (`useGarageStore` via Zustand `persist`) supporting popular makes and models.
  - Real-time part compatibility filtering and visual fitment badges across the product catalog.
- **Interactive Product Discovery:**
  - Glassmorphic product card hover overlays with instant **Quick View** modal previews (`QuickViewModal`).
  - Debounced live header search (`300ms`) with instant SKU/part-number (`AVX-*`) and title matching.
  - Multi-criteria catalog filtering (price range slider, brand, stock availability) and dynamic sorting.
- **Full Checkout & Payment Flow:**
  - **Stock Concurrency Guard (`/api/orders`):** Verifies live product inventory and `stock_quantity` against WooCommerce before order creation to prevent overselling (`HTTP 409` on conflict).
  - **Live Coupon Validation (`/api/coupons/validate`):** Server-side coupon verification and discount calculation.
  - **Shaparak Payment Gateway Simulation (`/payment/gateway`, `/payment/callback`, `/api/payment/verify`):** Simulated payment flow with callback verification and order status updates.
  - **Automated Customer Account Creation:** Seamless checkout-time registration (`@autovex-shop.local` fallback when email is omitted) and saved delivery address persistence.
- **Social Proof & Content:**
  - Dynamic product reviews (`/api/reviews`) displaying **Verified Buyer** badges.
  - Decoupled technical automotive blog (`/blog`, `/blog/[slug]`) and dynamic FAQ (`/faq`) powered by headless WordPress REST endpoints.
- **Mobile-First UX:**
  - Floating glassmorphic **Mobile Bottom Navigation Bar** (`MobileBottomNav`) with active route states, garage shortcut, cart badge, wishlist shortcut, and account access.
  - Slide-over **Cart Drawer** (`CartDrawer`), persistent wishlist (`useWishlistStore`), and non-blocking toast notifications.

---

### Architecture & Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework & Routing** | Next.js (`App Router`, SSR / Server Components + Route Handlers), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS, Glassmorphic Surfaces, Lucide React Icons |
| **State Management** | Zustand + `persist` middleware (`autovex-cart`, `autovex-wishlist`, `autovex-auth`, `autovex-garage`) |
| **Backend Integration** | Decoupled REST API (`/api/orders`, `/api/coupons/validate`, `/api/reviews`, `/api/auth/*`, `/api/payment/verify`) connected to WooCommerce / WordPress |
| **Validation & Localization** | Custom Persian digit conversion, Iranian mobile & postal code validation (`persian-utils.ts`) |

#### Core Application Routes

- `/` — Storefront home (SSR products & blog posts, hero, features bar, interactive catalog)
- `/product/[id]` — Dynamic product detail page with `AVX-*` technical tracking SKU & reviews
- `/checkout`, `/payment/gateway`, `/payment/callback` — End-to-end checkout and payment callback verification
- `/account`, `/auth/login`, `/wishlist`, `/track-order` — Customer portal, wishlist, and order tracking
- `/blog`, `/blog/[slug]`, `/faq`, `/about`, `/contact`, `/authenticity` — Headless editorial and trust pages

---

### Getting Started

1. **Clone the repository:**

   ```bash
   git clone https://github.com/mamadixm/autovex-headless-store.git
   cd autovex-headless-store
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and fill in your headless WordPress / WooCommerce backend credentials:

   ```bash
   cp .env.example .env.local
   ```

   ```env
   NEXT_PUBLIC_WORDPRESS_URL=http://localhost:10003
   WP_ADMIN_USER=your_wp_admin_username
   WP_ADMIN_PASS=your_wp_application_password
   WC_CONSUMER_KEY=ck_your_woocommerce_consumer_key
   WC_CONSUMER_SECRET=cs_your_woocommerce_consumer_secret
   ```

4. **Run locally or build for production:**

   ```bash
   npm run dev     # Start development server at http://localhost:3000
   npm run build   # Run TypeScript checks & production build
   npm run start   # Serve production build
   ```

---

<div dir="rtl">

## معرفی پروژه به فارسی

**AutoVex** یک پلتفرم فروشگاهی مدرن قطعات و لوازم یدکی خودرو با معماری **Headless** است که با **Next.js (App Router)**، **React**، **TypeScript** و **Tailwind CSS** توسعه یافته و از طریق **REST API** به بک‌اند مجزا (WordPress / WooCommerce) متصل می‌شود.

### مزایا و ویژگی‌های فنی کلیدی

- **رندر سمت سرور (SSR) و سئوی پیشرفته:** دریافت مستقیم محصولات و مقالات در Server Components با Next.js App Router برای سرعت بارگذاری بالا و ایندکس بهتر در موتورهای جستجو.
- **مدیریت وضعیت پایدار با Zustand:** ذخیره‌سازی خودکار سبد خرید (`autovex-cart`)، علاقه‌مندی‌ها (`autovex-wishlist`)، احراز هویت (`autovex-auth`) و خودروی انتخابی کاربر (`autovex-garage`) با middleware پایدار `persist`.
- **طراحی واکنش‌گرا و Glassmorphism:** رابط کاربری مدرن و راست‌چین (RTL) شامل نوار ناوبری شناور شیشه‌ای در موبایل (`MobileBottomNav`)، کشوی سبد خرید (`CartDrawer`) و پیش‌نمایش سریع محصول (`QuickViewModal`).
- **انتخاب‌گر هوشمند خودرو (Garage Selector):** فیلتر خودکار قطعات متناسب با برند و مدل خودروی انتخابی کاربر به همراه نمایش نشانگر سازگاری در کاتالوگ محصولات.
- **جستجو و فیلتر چندگانه:** جستجوی زنده با Debounce در هدر بر اساس نام یا کد فنی قطعه (`AVX-*`)، فیلتر بازه قیمت، برند، وضعیت موجودی و مرتب‌سازی پویا.
- **بررسی هم‌زمانی موجودی انبار (Stock Concurrency Guard):** استعلام لحظه‌ای موجودی از سرور پیش از ثبت نهایی سفارش در `/api/orders` برای جلوگیری از فروش بیش از موجودی واقعی انبار.
- **سیستم کد تخفیف و فرآیند کامل پرداخت:** اعتبارسنجی سمت سرور کدهای تخفیف (`/api/coupons/validate`)، شبیه‌سازی درگاه پرداخت شاپرک با تایید بازگشت (`/api/payment/verify`) و ساخت خودکار حساب کاربری در زمان تسویه حساب.
- **نظرات خریداران تاییدشده و مجله تخصصی:** نمایش دیدگاه‌های مشتریان با برچسب **خریدار تاییدشده (Verified Buyer)** و اتصال وبلاگ فنی خودرو و سوالات متداول به صورت Headless.

### راهنمای نصب و اجرا

```bash
# ۱. کلون کردن مخزن
git clone https://github.com/mamadixm/autovex-headless-store.git
cd autovex-headless-store

# ۲. نصب پکیج‌ها
npm install

# ۳. تنظیم متغیرهای محیطی
cp .env.example .env.local

# ۴. اجرای محیط توسعه یا بیلد نهایی
npm run dev
npm run build
```

</div>

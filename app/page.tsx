import Header from "@/components/Header";
import FlashDeal from "@/components/FlashDeal";
import ProductCatalog from "@/components/ProductCatalog";
import HomeBlogSection from "@/components/HomeBlogSection";
import Link from "next/link";
import {
  Phone,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ChevronLeft,
  SlidersHorizontal,
} from "lucide-react";

async function getProducts() {
  const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
  const user = process.env.WP_ADMIN_USER || "admin";
  const pass = process.env.WP_ADMIN_PASS || "admin1234";
  const auth = Buffer.from(`${user}:${pass}`).toString("base64");

  try {
    const res = await fetch(`${baseUrl}/wp-json/wc/v3/products?status=publish&per_page=30`, {
      cache: "no-store",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("خطا در واکشی محصولات:", error);
    return [];
  }
}

async function getLatestBlogPosts() {
  const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
  const user = process.env.WP_ADMIN_USER || "admin";
  const pass = process.env.WP_ADMIN_PASS || "admin1234";
  const auth = Buffer.from(`${user}:${pass}`).toString("base64");

  try {
    const catRes = await fetch(`${baseUrl}/wp-json/wp/v2/categories?slug=faq`, {
      cache: "no-store",
      headers: { Authorization: `Basic ${auth}` },
    });
    const categories = await catRes.json();
    const faqId = categories?.[0]?.id;

    const excludeQuery = faqId ? `&categories_exclude=${faqId}` : "";
    const res = await fetch(`${baseUrl}/wp-json/wp/v2/posts?per_page=3&_embed${excludeQuery}`, {
      cache: "no-store",
      headers: { Authorization: `Basic ${auth}` },
    });

    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    return [];
  }
}

export default async function HomePage() {
  const [products, blogPosts] = await Promise.all([getProducts(), getLatestBlogPosts()]);

  const dealProduct =
    products.find((p: any) => p.on_sale && (p.date_on_sale_to || p.sale_price)) ||
    products.find((p: any) => p.on_sale) ||
    products[0] ||
    null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      
      {/* تاپ‌بار اطلاعات */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2 text-slate-200">
              <Phone className="w-4 h-4 text-blue-400" />
              پشتیبانی تخصصی و استعلام قیمت: <span className="font-bold tracking-wide text-white">۰۲۱-۸۸۸۸۹۹۹۹</span>
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <span className="hidden sm:inline-block text-slate-300">
              مرکز پخش قطعات اصلی خودرو VIP Cargo
            </span>
          </div>

          <div className="flex items-center gap-5 text-slate-300 font-medium">
            <Link href="/blog" className="hover:text-white transition-colors text-blue-400 font-bold">مجله خودرو</Link>
            <span className="text-slate-600">|</span>
            <Link href="/track-order" className="hover:text-white transition-colors">پیگیری سفارش</Link>
            <span className="text-slate-600">|</span>
            <Link href="/authenticity" className="hover:text-white transition-colors">ضمانت اصالت کالا</Link>
            <span className="text-slate-600">|</span>
            <Link href="/contact" className="hover:text-white transition-colors">تماس با انبار مرکزی</Link>
          </div>
        </div>
      </div>

      <Header />

      {/* بنر هیرو */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden flex flex-col justify-center min-h-[340px] shadow-xl border border-slate-800">
            <div className="relative z-10 max-w-lg">
              <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold px-3 py-1.5 rounded-full mb-5">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                تضمین بهترین قیمت بازار چراغ‌برق
              </div>
              
              <h1 className="text-2xl sm:text-4xl font-black mb-4 leading-tight tracking-tight text-white">
                بزرگ‌ترین مرجع تخصصی <span className="text-blue-400">لوازم یدکی خودرو</span> در کشور
              </h1>
              
              <p className="text-slate-300 text-sm mb-8 leading-relaxed">
                ارسال اکسپرس به سراسر کشور، گارانتی تعویض و بازگشت وجه تا ۷ روز با فاکتور رسمی.
              </p>

              <a
                href="#products-list"
                className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl transition-all shadow-lg shadow-blue-600/30 inline-flex items-center gap-2 w-fit"
              >
                مشاهده و انتخاب قطعات
                <ChevronLeft className="w-4 h-4" />
              </a>
            </div>
            <div className="absolute -left-12 -bottom-12 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-7 text-white flex-1 flex flex-col justify-between shadow-lg">
              <div>
                <span className="text-xs font-bold bg-white/20 px-2.5 py-1 rounded-md">ارسال رایگان</span>
                <h3 className="font-black text-xl mt-3 mb-1">انواع لنت ترمز سرامیکی</h3>
                <p className="text-xs text-amber-100">بدون بو و سوت، استاندارد اروپایی</p>
              </div>
              <a href="#products-list" className="mt-4 text-xs font-extrabold flex items-center gap-1 hover:underline">
                مشاهده محصولات <ChevronLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-7 text-white flex-1 flex flex-col justify-between shadow-lg border border-slate-700/60">
              <div>
                <span className="text-xs font-bold bg-blue-500/20 text-blue-300 px-2.5 py-1 rounded-md">تخفیف ویژه</span>
                <h3 className="font-black text-xl mt-3 mb-1">کیت کلاچ و دیسک والئو</h3>
                <p className="text-xs text-slate-300">اصلی فرانسه با هولوگرام شرکتی</p>
              </div>
              <a href="#products-list" className="mt-4 text-xs font-extrabold flex items-center gap-1 text-blue-400 hover:underline">
                مشاهده مدل‌ها <ChevronLeft className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* بنر پیشنهاد شگفت‌انگیز */}
      <FlashDeal product={dealProduct} />

      {/* مزایا و گارانتی‌ها */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">ارسال سریع سراسر کشور</h4>
              <p className="text-xs text-slate-500 mt-0.5">تحویل اکسپرس با بسته‌بندی امن</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-r border-slate-100 pr-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">ضمانت اصالت ۱۰۰٪</h4>
              <p className="text-xs text-slate-500 mt-0.5">تضمین قطعات ارجینال شرکتی</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-r border-slate-100 pr-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">۷ روز ضمانت بازگشت</h4>
              <p className="text-xs text-slate-500 mt-0.5">بازگشت بدون قید و شرط کالا</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-r border-slate-100 pr-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900">تنوع بی‌نظیر قطعات</h4>
              <p className="text-xs text-slate-500 mt-0.5">پوشش تمامی خودروهای داخلی و خارجی</p>
            </div>
          </div>
        </div>
      </section>

      {/* کاتالوگ قطعات */}
      <ProductCatalog initialProducts={products} />

      {/* ویترین جدیدترین مقالات مجله خودرو */}
      <HomeBlogSection posts={blogPosts} />

      {/* فوتر */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-12 mt-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-white font-black text-xl mb-3 flex items-center gap-2">
              <span className="text-blue-500">Auto</span>Vex
            </div>
            <p className="leading-relaxed text-slate-400">
              بزرگ‌ترین فروشگاه تخصصی لوازم یدکی و قطعات مصرفی خودرو متصل به پایگاه داده ووکامرس.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-3 text-sm">خدمات مشتریان</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-white">درباره AutoVex</Link></li>
              <li><Link href="/faq" className="hover:text-white">پرسش‌های متداول</Link></li>
              <li><Link href="/authenticity" className="hover:text-white">ضمانت اصالت و بازگشت کالا</Link></li>
              <li><Link href="/track-order" className="hover:text-white">پیگیری آنلاین سفارش</Link></li>
              <li><Link href="/blog" className="hover:text-white text-blue-400">مقالات و آموزش خودرو</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-3 text-sm">دسته‌های پرفروش</h4>
            <ul className="space-y-2">
              <li><a href="#products-list" className="hover:text-white">لنت ترمز سرامیکی</a></li>
              <li><a href="#products-list" className="hover:text-white">کیت کلاچ و دیسک والئو</a></li>
              <li><a href="#products-list" className="hover:text-white">فیلتر روغن و هوا سرکان</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-3 text-sm">ارتباط با ما</h4>
            <p className="mb-2">دفتر مرکزی: تهران، بازار چراغ‌برق، خیابان ملت</p>
            <p className="text-white font-bold">تلفن: ۰۲۱-۸۸۸۸۹۹۹۹</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-slate-800 text-center text-slate-500">
          تمامی حقوق این وب‌سایت متعلق به AutoVex می‌باشد.
        </div>
      </footer>

    </div>
  );
}

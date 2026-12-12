import Link from "next/link";
import Header from "@/components/Header";
import AddToCartButton from "@/components/AddToCartButton";
import WishlistButton from "@/components/WishlistButton";
import ProductReviews from "@/components/ProductReviews";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Wrench,
  CheckCircle2,
  Box,
  Layers,
  Sparkles,
} from "lucide-react";
import { toPersianDigits } from "@/lib/persian-utils";

async function getProductData(id: string) {
  const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
  const user = process.env.WP_ADMIN_USER || "admin";
  const pass = process.env.WP_ADMIN_PASS || "admin1234";
  const auth = Buffer.from(`${user}:${pass}`).toString("base64");

  try {
    const res = await fetch(`${baseUrl}/wp-json/wc/v3/products/${id}`, {
      cache: "no-store",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    return null;
  }
}

export default async function ProductPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const product = await getProductData(params.id);

  if (!product || !product.id) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
        <Header />
        <div className="max-w-md mx-auto my-24 p-8 bg-white rounded-3xl text-center border border-slate-200 shadow-sm">
          <div className="w-14 h-14 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4 font-black text-xl">
            !
          </div>
          <h2 className="font-black text-slate-900 text-lg mb-2">قطعه مورد نظر یافت نشد</h2>
          <p className="text-xs text-slate-400 mb-6 leading-relaxed">
            این قطعه ممکن است به اتمام رسیده باشد یا پارت‌نامبر آن تغییر کرده باشد.
          </p>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-3.5 rounded-2xl transition-colors shadow-md shadow-blue-600/20"
          >
            بازگشت به لیست محصولات
          </Link>
        </div>
      </div>
    );
  }

  const imageSrc = product.images?.[0]?.src || null;
  const inStock = product.stock_status === "instock";
  const price = product.price
    ? `${toPersianDigits(Number(product.price).toLocaleString("fa-IR"))} تومان`
    : "تماس بگیرید";

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* نوار راهنما (Breadcrumbs) */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 text-xs font-bold transition-colors"
          >
            <ArrowRight className="w-4 h-4" /> بازگشت به کاتالوگ قطعات
          </Link>

          <span className="text-[11px] text-slate-400 hidden sm:inline-block">
            کد رهگیری فنی کالا: <b className="font-mono text-slate-600">AVX-{product.id}</b>
          </span>
        </div>

        {/* کارت اصلی با طراحی مینیمال و متوازن */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* ستون راست: عکس محصول با پس‌زمینه لطیف */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full aspect-square bg-gradient-to-b from-slate-50 to-slate-100/60 rounded-3xl p-8 flex items-center justify-center border border-slate-100/80 overflow-hidden group">
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="flex flex-col items-center text-slate-300 text-xs">
                  <Box className="w-12 h-12 mb-2 stroke-1" />
                  بدون عکس
                </div>
              )}
              <WishlistButton productId={product.id} productName={product.name} />
            </div>

            {/* گواهی و بج زیر عکس */}
            <div className="w-full mt-4 flex items-center justify-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100 text-[11px] text-slate-500 font-medium">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              تضمین اصالت فیزیکی و تطابق با نمونه فابریک خودرو
            </div>
          </div>

          {/* ستون چپ: جزئیات فنی، پارت‌نامبر و دکمه خرید */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="bg-blue-50 text-blue-600 text-[11px] font-black px-3 py-1 rounded-full">
                  قطعه اصلی استاندارد OEM
                </span>
                {inStock ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 text-[11px] font-bold px-3 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    موجود در انبار مرکزی تهران
                  </span>
                ) : (
                  <span className="bg-rose-50 text-rose-600 text-[11px] font-bold px-3 py-1 rounded-full">
                    در حال تامین
                  </span>
                )}
              </div>

              <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug mb-4">
                {product.name}
              </h1>

              {/* خلاصه مشخصات در کادرهای مدرن */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 block mb-1">کد انبار</span>
                  <span className="text-xs font-black text-slate-800 font-mono">#{product.id}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 block mb-1">گارانتی</span>
                  <span className="text-xs font-black text-slate-800">اصالت شرکتی</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 block mb-1">مهلت تست</span>
                  <span className="text-xs font-black text-slate-800">۷ روز کاری</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 block mb-1">نوع ارسال</span>
                  <span className="text-xs font-black text-slate-800">اکسپرس</span>
                </div>
              </div>

              {/* مزایای ۴ گانه خرید */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 text-xs text-slate-700 bg-white">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>ضمانت تطابق کامل با سیلندر و گیربکس</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 text-xs text-slate-700 bg-white">
                  <Truck className="w-5 h-5 text-blue-600 shrink-0" />
                  <span>ارسال فوری با تیپاکس، باربری یا پیک</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 text-xs text-slate-700 bg-white">
                  <RotateCcw className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>امکان بازگشت کالا بدون قید و شرط</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 text-xs text-slate-700 bg-white">
                  <Wrench className="w-5 h-5 text-purple-600 shrink-0" />
                  <span>پشتیبانی فنی و استعلام با شماره شاسی</span>
                </div>
              </div>
            </div>

            {/* نوار قیمت و دکمه خرید چسبان */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-slate-50/60 p-5 rounded-2xl border">
              <div>
                <span className="text-[11px] text-slate-400 block font-semibold">قیمت نهایی با احتساب مالیات:</span>
                <span className="text-2xl font-black text-blue-600">{price}</span>
              </div>

              <div className="w-full sm:w-auto">
                <AddToCartButton product={product} />
              </div>
            </div>

          </div>

        </div>

        {/* تب توضیحات فنی و جزئیات دقیق */}
        <div className="mt-10 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" />
              توضیحات تکمیلی و نکات نصب
            </h3>
          </div>

          <div
            className="prose prose-slate max-w-none text-xs sm:text-sm leading-loose text-slate-600 space-y-3"
            dangerouslySetInnerHTML={{
              __html:
                product.description ||
                product.short_description ||
                "این قطعه از شرکت‌های اصلی و وارداتی معتبر تامین شده و دارای استانداردهای رسمی خط تولید می‌باشد. در زمان تعویض حتماً توسط تکنسین ماهر نصب شود تا شامل گارانتی بی‌قید و شرط گردد.",
            }}
          />
        </div>

        {/* بخش نظرات خریداران واقعی */}
        <ProductReviews productId={product.id} />
      </main>
    </div>
  );
}

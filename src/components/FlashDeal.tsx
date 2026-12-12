"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Zap, ArrowLeft, Clock } from "lucide-react";

interface FlashDealProps {
  product: any | null;
}

export default function FlashDeal({ product }: FlashDealProps) {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!product) return;

    // استخراج زمان پایان از ووکامرس (date_on_sale_to) یا تعریف پایان روز جاری
    let targetTime: number;
    if (product.date_on_sale_to) {
      targetTime = new Date(product.date_on_sale_to).getTime();
    } else {
      // اگر تاریخ پایان تنظیم نشده بود، تا ساعت ۲۴ امشب مهلت داده می‌شود
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      targetTime = endOfDay.getTime();
    }

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (difference <= 0) {
        setIsExpired(true);
        return { hours: 0, minutes: 0, seconds: 0 };
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return { hours, minutes, seconds };
    };

    setTimeLeft(calculateTime());

    const timer = setInterval(() => {
      const remaining = calculateTime();
      setTimeLeft(remaining);
    }, 1000);

    return () => clearInterval(timer);
  }, [product]);

  if (!product || isExpired) return null;

  // محاسبه درصد تخفیف واقعی
  const regularPrice = Number(product.regular_price || product.price);
  const salePrice = Number(product.sale_price || product.price);
  const discountPercent =
    regularPrice > salePrice
      ? Math.round(((regularPrice - salePrice) / regularPrice) * 100)
      : null;

  const imageSrc = product.images?.[0]?.src || null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-4">
      <div className="bg-gradient-to-l from-rose-600 via-rose-700 to-red-800 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        
        {/* اطلاعات زنده محصول از وردپرس */}
        <div className="flex items-center gap-5 text-center md:text-right z-10">
          {imageSrc ? (
            <div className="w-20 h-20 bg-white rounded-2xl p-2 shrink-0 hidden sm:flex items-center justify-center shadow-md">
              <img src={imageSrc} alt={product.name} className="w-full h-full object-contain" />
            </div>
          ) : (
            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0">
              <Zap className="w-7 h-7 text-yellow-300 animate-pulse" />
            </div>
          )}

          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <span className="bg-yellow-400 text-rose-950 text-[10px] font-black px-2.5 py-0.5 rounded-md shadow-sm">
                پیشنهاد شگفت‌انگیز ووکامرس
              </span>
              {discountPercent && (
                <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                  {discountPercent}٪ تخفیف انحصاری
                </span>
              )}
            </div>
            <h3 className="text-xl md:text-2xl font-black mt-2 leading-tight">
              {product.name}
            </h3>
            <p className="text-rose-100 text-xs mt-1">
              قیمت ویژه: <b className="text-white text-sm">{Number(product.price).toLocaleString("fa-IR")} تومان</b>
              {product.regular_price && (
                <span className="line-through text-rose-300 mr-2 text-[11px]">
                  {Number(product.regular_price).toLocaleString("fa-IR")}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* شمارش معکوس متصل به تایم انقضای وردپرس */}
        <div className="flex items-center gap-4 z-10">
          {mounted && (
            <div className="flex items-center gap-2 text-center font-black">
              <div className="bg-white/15 backdrop-blur-sm px-3.5 py-2.5 rounded-2xl min-w-12 border border-white/10">
                <span className="text-xl block leading-none">{String(timeLeft.seconds).padStart(2, "0")}</span>
                <span className="text-[9px] text-rose-200 mt-1 block">ثانیه</span>
              </div>
              <span className="text-lg opacity-60">:</span>
              <div className="bg-white/15 backdrop-blur-sm px-3.5 py-2.5 rounded-2xl min-w-12 border border-white/10">
                <span className="text-xl block leading-none">{String(timeLeft.minutes).padStart(2, "0")}</span>
                <span className="text-[9px] text-rose-200 mt-1 block">دقیقه</span>
              </div>
              <span className="text-lg opacity-60">:</span>
              <div className="bg-white/15 backdrop-blur-sm px-3.5 py-2.5 rounded-2xl min-w-12 border border-white/10">
                <span className="text-xl block leading-none">{String(timeLeft.hours).padStart(2, "0")}</span>
                <span className="text-[9px] text-rose-200 mt-1 block">ساعت</span>
              </div>
            </div>
          )}

          <Link
            href={`/product/${product.id}`}
            className="bg-white text-rose-700 hover:bg-rose-50 font-black text-xs px-5 py-3.5 rounded-2xl transition-all shadow-md flex items-center gap-1.5 whitespace-nowrap active:scale-95"
          >
            خرید قطعه
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* گرادیان پس‌زمینه تزئینی */}
        <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </div>
    </section>
  );
}

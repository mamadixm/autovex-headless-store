"use client";

import { useEffect } from "react";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import WishlistButton from "@/components/WishlistButton";
import { toPersianDigits } from "@/lib/persian-utils";
import { X, ShieldCheck, Truck, RotateCcw, CheckCircle2, ArrowLeft, Box } from "lucide-react";

interface QuickViewModalProps {
  product: any | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const imageSrc = product.images?.[0]?.src || null;
  const inStock = product.stock_status === "instock";
  const regularPrice = Number(product.regular_price || product.price);
  const currentPrice = Number(product.price);
  const hasDiscount = product.on_sale && regularPrice > currentPrice;
  const discountPercent = hasDiscount
    ? Math.round(((regularPrice - currentPrice) / regularPrice) * 100)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" dir="rtl">
      
      {/* لایه پس‌زمینه تیره و بلور */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
      />

      {/* پنجره مودال پیش‌نمایش سریع */}
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* دکمه بستن */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer z-20"
          title="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
          
          {/* عکس محصول */}
          <div className="relative aspect-square bg-slate-50 rounded-2xl p-6 flex items-center justify-center border border-slate-100 overflow-hidden">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center text-slate-300 text-xs">
                <Box className="w-10 h-10 mb-2 stroke-1" />
                بدون تصویر
              </div>
            )}

            {hasDiscount && (
              <span className="absolute top-3.5 right-3.5 bg-rose-500 text-white text-[10px] font-black px-2.5 py-1 rounded-xl shadow-sm">
                {toPersianDigits(discountPercent || 0)}٪ تخفیف ویژه
              </span>
            )}
          </div>

          {/* محتوا و مشخصات سریع */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg">
                  پارت‌نامبر: AVX-{product.id}
                </span>
                {inStock ? (
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    موجود در انبار
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-rose-500">ناموجود</span>
                )}
              </div>

              <h2 className="text-base sm:text-lg font-black text-slate-900 leading-snug mb-3">
                {product.name}
              </h2>

              <div
                className="text-xs text-slate-500 leading-relaxed max-h-28 overflow-y-auto line-clamp-4 mb-4"
                dangerouslySetInnerHTML={{
                  __html:
                    product.short_description ||
                    product.description ||
                    "این قطعه با رعایت بالاترین استانداردهای ایمنی و فابریک کارخانه تولید شده است.",
                }}
              />

              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 border-t border-slate-100 pt-3">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>ضمانت اصالت فیزیکی</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>ارسال فوری به سراسر کشور</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>۷ روز ضمانت بازگشت</span>
                </div>
              </div>
            </div>

            {/* بخش قیمت و دکمه‌ها */}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">قیمت قطعه:</span>
                <div className="text-left">
                  {hasDiscount && (
                    <span className="text-[11px] text-slate-400 line-through block leading-none mb-0.5">
                      {toPersianDigits(regularPrice.toLocaleString("fa-IR"))}
                    </span>
                  )}
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-black text-blue-600">
                      {product.price ? toPersianDigits(currentPrice.toLocaleString("fa-IR")) : "استعلام"}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">تومان</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex-1">
                  <AddToCartButton product={product} />
                </div>
                <Link
                  href={`/product/${product.id}`}
                  onClick={onClose}
                  className="h-11 px-4 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all flex items-center gap-1 whitespace-nowrap"
                >
                  صفحه کامل
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

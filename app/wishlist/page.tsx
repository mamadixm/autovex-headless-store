"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useCartStore } from "@/lib/cart-store";
import { useToastStore } from "@/lib/toast-store";
import { toPersianDigits } from "@/lib/persian-utils";
import { Heart, Trash2, ShoppingBag, ArrowRight, Loader2 } from "lucide-react";

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const { items, toggleWishlist } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (items.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }

    const fetchWishlistProducts = async () => {
      try {
        const res = await fetch("/api/test-wc");
        const json = await res.json();
        const allProducts = json.rawResponse || [];
        const filtered = allProducts.filter((p: any) => items.includes(p.id));
        setProducts(filtered);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistProducts();
  }, [mounted, items]);

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: Number(product.price) || 0,
      image: product.images?.[0]?.src || null,
    });
    showToast({
      title: "به سبد خرید اضافه شد",
      message: product.name,
      type: "success",
    });
  };

  const handleRemove = (id: number, name: string) => {
    toggleWishlist(id);
    showToast({
      title: "از علاقه‌مندی‌ها حذف شد",
      message: name,
      type: "info",
    });
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2.5">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
              لیست قطعات نشان‌شده (علاقه‌مندی‌ها)
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              قطعاتی که برای بررسی و خرید بعدی ذخیره کرده‌اید
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-2.5 rounded-xl transition-colors"
          >
            مشاهده سایر قطعات <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-slate-200">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-3" />
            <span className="text-xs text-slate-400 font-bold">در حال واکشی اطلاعات از انبار...</span>
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-slate-200/80 shadow-sm max-w-lg mx-auto">
            <div className="w-16 h-16 bg-rose-50 text-rose-400 rounded-3xl flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-base font-black text-slate-900 mb-2">لیست علاقه‌مندی‌های شما خالی است</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              با کلیک روی آیکون قلب در کنار هر قطعه، می‌توانید آن را به این لیست اضافه کنید تا بعداً راحت‌تر پیدا کنید.
            </p>
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-3.5 rounded-2xl transition-all shadow-md shadow-blue-600/20"
            >
              رفتن به فروشگاه و انتخاب قطعات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const imageSrc = product.images?.[0]?.src || null;
              const price = product.price
                ? `${toPersianDigits(Number(product.price).toLocaleString("fa-IR"))} تومان`
                : "تماس بگیرید";

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 group"
                >
                  <div className="relative w-full h-52 bg-slate-50 p-4 flex items-center justify-center border-b border-slate-100">
                    <Link href={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
                      {imageSrc ? (
                        <img
                          src={imageSrc}
                          alt={product.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="text-xs text-slate-400 font-bold">بدون تصویر</div>
                      )}
                    </Link>

                    <button
                      onClick={() => handleRemove(product.id, product.name)}
                      className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                      title="حذف از لیست"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-blue-600 block mb-1.5">اصلی و دارای ضمانت</span>
                      <Link href={`/product/${product.id}`}>
                        <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-relaxed mb-4">
                          {product.name}
                        </h3>
                      </Link>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">قیمت:</span>
                        <span className="text-base font-black text-blue-600">{price}</span>
                      </div>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className="h-10 px-4 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>خرید قطعه</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

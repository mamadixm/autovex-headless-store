"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import QuickViewModal from "@/components/QuickViewModal";
import { useGarageStore } from "@/lib/garage-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useToastStore } from "@/lib/toast-store";
import { toPersianDigits } from "@/lib/persian-utils";
import { SlidersHorizontal, ArrowUpDown, Car, Check, Box, Eye, Heart } from "lucide-react";

export default function ProductCatalog({ initialProducts }: { initialProducts: any[] }) {
  const vehicle = useGarageStore((s) => s.vehicle);
  const { isInWishlist, toggleWishlist } = useWishlistStore();
  const showToast = useToastStore((s) => s.showToast);

  const [activeTab, setActiveTab] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [maxPrice, setMaxPrice] = useState(10000000);

  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);

  const categories = [
    { id: "all", label: "همه قطعات" },
    { id: "brake", label: "لنت و ترمز", keyword: "لنت" },
    { id: "clutch", label: "کلاچ و گیربکس", keyword: "کلاچ" },
    { id: "filter", label: "فیلتر و مصرفی", keyword: "فیلتر" },
  ];

  const brands = ["all", "والئو (Valeo)", "سرکان", "ایساکو", "عظام"];

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      if (activeTab !== "all") {
        const cat = categories.find((c) => c.id === activeTab);
        if (cat?.keyword && !product.name.toLowerCase().includes(cat.keyword)) {
          return false;
        }
      }

      if (vehicle) {
        const matched =
          product.name.includes(vehicle.model) ||
          (product.description && product.description.includes(vehicle.model));
        if (!matched) return false;
      }

      if (onlyInStock && product.stock_status === "outofstock") {
        return false;
      }

      if (selectedBrand !== "all") {
        const cleanBrand = selectedBrand.split(" ")[0];
        if (!product.name.includes(cleanBrand)) return false;
      }

      const price = Number(product.price) || 0;
      if (price > maxPrice) return false;

      return true;
    });
  }, [initialProducts, activeTab, vehicle, onlyInStock, selectedBrand, maxPrice]);

  const sorted = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return (Number(a.price) || 0) - (Number(b.price) || 0);
    if (sortBy === "price-high") return (Number(b.price) || 0) - (Number(a.price) || 0);
    return 0;
  });

  const handleWishlistToggle = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    e.stopPropagation();
    const isSaved = isInWishlist(product.id);
    toggleWishlist(product.id);
    showToast({
      title: isSaved ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد",
      message: product.name,
      type: isSaved ? "info" : "success",
    });
  };

  return (
    <>
      <section id="products-list" className="max-w-7xl mx-auto px-4 py-12">
        {vehicle && (
          <div className="mb-6 p-4 rounded-3xl bg-blue-50/80 border border-blue-200/80 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3 text-xs text-blue-900 font-bold">
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <Car className="w-4 h-4" />
              </div>
              <span>فیلتر گاراژ فعال: قطعات کاملاً سازگار با <b>{vehicle.model}</b></span>
            </div>
            <span className="text-xs bg-white text-blue-700 border border-blue-100 px-3 py-1.5 rounded-xl font-black shadow-xs">
              {toPersianDigits(sorted.length)} قطعه
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm h-fit space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                فیلترهای پیشرفته
              </h3>
              <button
                onClick={() => {
                  setActiveTab("all");
                  setOnlyInStock(false);
                  setSelectedBrand("all");
                  setMaxPrice(10000000);
                }}
                className="text-[11px] font-bold text-slate-400 hover:text-rose-600 cursor-pointer transition-colors"
              >
                پاکسازی همه
              </button>
            </div>

            <div>
              <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="w-4 h-4 accent-blue-600 rounded"
                />
                فقط قطعات موجود در انبار
              </label>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
                <span>سقف قیمت:</span>
                <span className="text-blue-600 font-black">{toPersianDigits(maxPrice.toLocaleString("fa-IR"))} تومان</span>
              </div>
              <input
                type="range"
                min={200000}
                max={10000000}
                step={100000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2">برند سازنده قطعه</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-600"
              >
                <option value="all">همه برندها</option>
                {brands.slice(1).map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {categories.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                        : "bg-white text-slate-600 border border-slate-200/90 hover:bg-slate-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl px-3 py-2 outline-none"
                >
                  <option value="default">پیش‌فرض (جدیدترین)</option>
                  <option value="price-low">ارزان‌ترین</option>
                  <option value="price-high">گران‌ترین</option>
                </select>
              </div>
            </div>

            {sorted.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center text-slate-400 border border-slate-200">
                قطعه‌ای منطبق با فیلترهای انتخابی یافت نشد.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sorted.map((product) => {
                  const imageSrc = product.images?.[0]?.src || null;
                  const inStock = product.stock_status === "instock";
                  const regularPrice = Number(product.regular_price || product.price);
                  const currentPrice = Number(product.price);
                  const hasDiscount = product.on_sale && regularPrice > currentPrice;
                  const discountPercent = hasDiscount
                    ? Math.round(((regularPrice - currentPrice) / regularPrice) * 100)
                    : null;
                  const isSaved = isInWishlist(product.id);

                  return (
                    <article
                      key={product.id}
                      className="bg-white rounded-3xl border border-slate-200/70 overflow-hidden flex flex-col justify-between hover:shadow-2xl hover:border-blue-400/60 transition-all duration-300 group relative"
                    >
                      <div className="relative w-full h-56 bg-gradient-to-b from-slate-50/80 to-slate-100/40 p-6 flex items-center justify-center border-b border-slate-100/80 overflow-hidden">
                        <Link href={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
                          {imageSrc ? (
                            <img
                              src={imageSrc}
                              alt={product.name}
                              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                            />
                          ) : (
                            <div className="flex flex-col items-center text-slate-300 text-xs font-bold">
                              <Box className="w-8 h-8 mb-1 stroke-1" />
                              بدون تصویر
                            </div>
                          )}
                        </Link>

                        {/* لایه هاور شیشه‌ای با دو دکمه کاملاً هم‌اندازه و هم‌تراز */}
                        <div className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3.5 pointer-events-none group-hover:pointer-events-auto z-20">
                          {/* دکمه چشم (پیش‌نمایش سریع) */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setQuickViewProduct(product);
                            }}
                            className="w-11 h-11 rounded-full bg-white text-slate-700 hover:text-blue-600 shadow-xl flex items-center justify-center transition-all transform translate-y-2 group-hover:translate-y-0 duration-200 cursor-pointer active:scale-90"
                            title="مشاهده سریع مشخصات"
                          >
                            <Eye className="w-5 h-5" />
                          </button>

                          {/* دکمه قلب (علاقه‌مندی‌ها) */}
                          <button
                            type="button"
                            onClick={(e) => handleWishlistToggle(e, product)}
                            className={`w-11 h-11 rounded-full bg-white shadow-xl flex items-center justify-center transition-all transform translate-y-2 group-hover:translate-y-0 duration-200 cursor-pointer active:scale-90 ${
                              isSaved ? "text-rose-500" : "text-slate-700 hover:text-rose-500"
                            }`}
                            title="افزودن به علاقه‌مندی‌ها"
                          >
                            <Heart className={`w-5 h-5 ${isSaved ? "fill-rose-500" : ""}`} />
                          </button>
                        </div>

                        {hasDiscount && (
                          <span className="absolute top-3.5 right-3.5 bg-rose-500 text-white text-[10px] font-black px-2.5 py-1 rounded-xl shadow-md shadow-rose-500/20 z-10">
                            {toPersianDigits(discountPercent || 0)}٪ تخفیف
                          </span>
                        )}

                        {vehicle && (
                          <div className="absolute bottom-2.5 right-2.5 bg-emerald-600/95 backdrop-blur-md text-white text-[9px] font-black px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm z-10">
                            <Check className="w-3 h-3" />
                            <span>سازگار با {vehicle.model}</span>
                          </div>
                        )}
                      </div>

                      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                        <div>
                          <div className="flex items-center justify-between text-[11px] mb-2 text-slate-400">
                            <span className="font-mono">کد: AVX-{product.id}</span>
                            <span className={inStock ? "text-emerald-600 font-bold flex items-center gap-1" : "text-rose-500"}>
                              {inStock ? (
                                <>
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                  موجود در انبار
                                </>
                              ) : (
                                "ناموجود"
                              )}
                            </span>
                          </div>

                          <Link href={`/product/${product.id}`}>
                            <h3 className="font-bold text-sm text-slate-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                              {product.name}
                            </h3>
                          </Link>
                        </div>

                        <div className="border-t border-slate-100 pt-3.5 flex items-center justify-between">
                          <div>
                            {hasDiscount && (
                              <span className="text-[11px] text-slate-400 line-through block leading-none mb-1">
                                {toPersianDigits(regularPrice.toLocaleString("fa-IR"))}
                              </span>
                            )}
                            <div className="flex items-baseline gap-1">
                              <span className="text-base font-black text-slate-950">
                                {product.price ? toPersianDigits(currentPrice.toLocaleString("fa-IR")) : "استعلام"}
                              </span>
                              <span className="text-[10px] text-slate-400 font-bold">تومان</span>
                            </div>
                          </div>

                          <AddToCartButton product={product} />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}

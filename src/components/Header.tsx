"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import VehicleSelector from "./VehicleSelector";
import { Search, ShoppingBag, User, Heart, Loader2, X } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { useAuthStore } from "@/lib/auth-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import CartDrawer from "./CartDrawer";

export default function Header() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const totalCount = useCartStore((s) => s.getTotalCount());
  const totalPrice = useCartStore((s) => s.getTotalPrice());
  const wishlistItems = useWishlistStore((s) => s.items);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/test-wc`);
        const json = await res.json();
        const items = json.rawResponse || [];
        const filtered = items.filter((item: any) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setSearchResults(filtered);
        setShowResults(true);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAccountClick = () => {
    if (user) {
      router.push("/account");
    } else {
      router.push("/auth/login");
    }
  };

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4 sm:gap-6">
          
          {/* لوگو */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-11 h-11 bg-gradient-to-tr from-blue-700 to-blue-500 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
              A
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-slate-950 tracking-tight leading-none">
                Auto<span className="text-blue-600">Vex</span>
              </span>
              <span className="text-[10px] text-slate-400 font-extrabold tracking-widest mt-1 uppercase">
                Automotive Parts Platform
              </span>
            </div>
          </Link>

          {/* باکس جستجو */}
          <div className="hidden lg:block shrink-0"><VehicleSelector /></div>
          <div ref={searchRef} className="flex-1 max-w-xl lg:max-w-2xl hidden md:block relative">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim().length >= 2 && setShowResults(true)}
                placeholder="جستجوی قطعه، کد فنی، شماره شاسی..."
                className="w-full h-12 bg-slate-100/90 text-sm rounded-2xl pr-5 pl-24 border border-slate-200/70 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100/70 transition-all outline-none text-slate-800 placeholder-slate-400"
              />
              <div className="absolute left-2 flex items-center gap-1.5">
                {isLoading && <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />}
                {searchQuery && (
                  <button
                    onClick={() => { setSearchQuery(""); setShowResults(false); }}
                    className="p-1 hover:bg-slate-200 rounded-lg text-slate-400 cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>جستجو</span>
                </button>
              </div>
            </div>

            {showResults && (
              <div className="absolute top-14 inset-x-0 bg-white border border-slate-200 shadow-2xl rounded-2xl overflow-hidden z-50 max-h-96 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-400 font-medium">
                    هیچ محصولی با این عبارت یافت نشد.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        href={`/product/${item.id}`}
                        onClick={() => setShowResults(false)}
                        className="flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors"
                      >
                        <div className="w-12 h-12 bg-slate-100 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                          {item.images?.[0]?.src ? (
                            <img src={item.images[0].src} alt={item.name} className="w-full h-full object-contain" />
                          ) : (
                            <span className="text-[10px] text-slate-400">بدون تصویر</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-slate-800 truncate mb-1">{item.name}</h4>
                          <span className="text-xs font-extrabold text-blue-600">
                            {item.price ? `${Number(item.price).toLocaleString("fa-IR")} تومان` : "تماس بگیرید"}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* نوار کنترلی هدر (علاقه‌مندی، کاربری، سبد خرید) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            
            {/* دکمه لیست علاقه‌مندی‌ها */}
            <Link
              href="/wishlist"
              className="h-12 w-12 rounded-2xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-600 hover:text-rose-600 transition-all flex items-center justify-center relative shadow-sm active:scale-95 group"
              title="لیست علاقه‌مندی‌ها"
            >
              <Heart className="w-5 h-5 transition-transform group-hover:scale-110" />
              {mounted && wishlistItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* دکمه حساب کاربری */}
            <button
              onClick={handleAccountClick}
              className="h-12 px-3 sm:px-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-2.5 text-slate-700 shadow-sm cursor-pointer group active:scale-95"
            >
              <div className="w-7 h-7 rounded-xl bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600 transition-colors flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <div className="text-right hidden sm:block">
                <span className="text-[10px] text-slate-400 block font-medium leading-none mb-1">
                  {mounted && user ? "خوش آمدید" : "پروفایل"}
                </span>
                <span className="text-xs font-black text-slate-800 block leading-none truncate max-w-[100px]">
                  {mounted && user ? user.first_name || user.username : "ورود / ثبت‌نام"}
                </span>
              </div>
            </button>

            {/* دکمه سبد خرید کپسولی */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="h-12 px-3.5 sm:px-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition-all shadow-md shadow-blue-600/25 flex items-center gap-3 cursor-pointer active:scale-95 group"
            >
              <div className="relative flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white/90 group-hover:scale-110 transition-transform" />
                {mounted && totalCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-rose-500 text-white text-[10px] font-black min-w-4 h-4 px-1 rounded-full flex items-center justify-center ring-2 ring-white">
                    {totalCount}
                  </span>
                )}
              </div>
              
              <div className="text-right hidden sm:block">
                <span className="text-[10px] text-blue-200 block font-medium leading-none mb-1">
                  سبد خرید
                </span>
                <span className="text-xs font-black text-white block leading-none">
                  {mounted && totalPrice > 0 ? `${totalPrice.toLocaleString("fa-IR")} تومان` : "۰ کالا"}
                </span>
              </div>
            </button>

          </div>
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

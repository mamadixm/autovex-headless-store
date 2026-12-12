"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Car, ShoppingBag, Heart, User } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useGarageStore } from "@/lib/garage-store";
import { useAuthStore } from "@/lib/auth-store";
import CartDrawer from "./CartDrawer";

export default function MobileBottomNav() {
  const [mounted, setMounted] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const totalCount = useCartStore((s) => s.getTotalCount());
  const wishlistItems = useWishlistStore((s) => s.items);
  const vehicle = useGarageStore((s) => s.vehicle);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isActive = (path: string) => pathname === path;

  const handleAccountClick = () => {
    if (user) {
      router.push("/account");
    } else {
      router.push("/auth/login");
    }
  };

  return (
    <>
      {/* فضای خالی امن در انتهای صفحه تا محتوا زیر نوار پنهان نماند */}
      <div className="h-24 md:hidden" />

      {/* نوار ناوبری شناور شیشه‌ای */}
      <nav
        aria-label="منوی موبایل"
        className="fixed bottom-3 inset-x-3 z-50 md:hidden bg-white/85 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(15,23,42,0.15)] rounded-3xl px-3 py-2 transition-all duration-300"
      >
        <div className="flex items-center justify-around relative">
          
          {/* دکمه خانه */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all ${
              isActive("/") ? "text-blue-600 scale-105" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <div className={`p-1 rounded-xl transition-all ${isActive("/") ? "bg-blue-50" : ""}`}>
              <Home className={`w-5 h-5 ${isActive("/") ? "stroke-[2.5]" : "stroke-[1.8]"}`} />
            </div>
            <span className="text-[10px] font-black mt-0.5">فروشگاه</span>
          </Link>

          {/* دکمه گاراژ من / انتخاب خودرو */}
          <a
            href="#products-list"
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all ${
              vehicle ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <div className={`p-1 rounded-xl transition-all ${vehicle ? "bg-blue-50" : ""}`}>
              <Car className={`w-5 h-5 ${vehicle ? "stroke-[2.5] text-blue-600" : "stroke-[1.8]"}`} />
            </div>
            <span className="text-[10px] font-black mt-0.5 truncate max-w-[55px]">
              {vehicle ? vehicle.model : "خودرو من"}
            </span>
          </a>

          {/* دکمه برجسته مرکزی: سبد خرید شیشه‌ای شناور */}
          <div className="-top-5 relative">
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-500 text-white flex items-center justify-center shadow-xl shadow-blue-600/40 border-4 border-slate-50 transition-transform active:scale-90 group cursor-pointer"
              title="سبد خرید"
            >
              <div className="relative">
                <ShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform stroke-[2.2]" />
                {totalCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-rose-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white animate-pulse">
                    {totalCount}
                  </span>
                )}
              </div>
            </button>
          </div>

          {/* دکمه علاقه‌مندی‌ها */}
          <Link
            href="/wishlist"
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all relative ${
              isActive("/wishlist") ? "text-rose-600 scale-105" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <div className={`p-1 rounded-xl transition-all ${isActive("/wishlist") ? "bg-rose-50" : ""}`}>
              <Heart
                className={`w-5 h-5 ${
                  isActive("/wishlist") ? "fill-rose-500 stroke-rose-500 stroke-[2.2]" : "stroke-[1.8]"
                }`}
              />
            </div>
            {wishlistItems.length > 0 && (
              <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
            )}
            <span className="text-[10px] font-black mt-0.5">نشان‌شده‌ها</span>
          </Link>

          {/* دکمه پروفایل / حساب کاربری */}
          <button
            onClick={handleAccountClick}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all cursor-pointer ${
              isActive("/account") || isActive("/auth/login")
                ? "text-blue-600 scale-105"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <div
              className={`p-1 rounded-xl transition-all ${
                isActive("/account") || isActive("/auth/login") ? "bg-blue-50" : ""
              }`}
            >
              <User
                className={`w-5 h-5 ${
                  isActive("/account") || isActive("/auth/login") ? "stroke-[2.5]" : "stroke-[1.8]"
                }`}
              />
            </div>
            <span className="text-[10px] font-black mt-0.5 truncate max-w-[55px]">
              {user ? user.first_name || "پروفایل" : "ورود"}
            </span>
          </button>

        </div>
      </nav>

      {/* کشوی سبد خرید متصل به دکمه مرکزی */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

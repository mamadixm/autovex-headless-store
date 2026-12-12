"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { useAuthStore } from "@/lib/auth-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useToastStore } from "@/lib/toast-store";
import { toPersianDigits } from "@/lib/persian-utils";
import {
  User,
  LogOut,
  PackageCheck,
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
  Heart,
  MapPin,
  Clock,
} from "lucide-react";

export default function AccountDashboard() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const wishlistItems = useWishlistStore((s) => s.items);
  const showToast = useToastStore((s) => s.showToast);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!user) {
      router.push("/auth/login");
    }
  }, [user, router]);

  if (!mounted || !user) return null;

  const handleLogout = () => {
    logout();
    showToast({ title: "خروج از حساب", message: "با موفقیت خارج شدید.", type: "info" });
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-900">پنل کاربری من</h1>
            <p className="text-xs text-slate-400 mt-1">مدیریت مشخصات خریدار، سوابق سفارشات و علاقه‌مندی‌ها</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> خروج از سیستم
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* ستون راست: کارت مشخصات کاربر */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col items-center text-center h-fit">
            <div className="w-20 h-20 bg-gradient-to-tr from-blue-600 to-blue-400 text-white rounded-3xl flex items-center justify-center font-black text-3xl mb-4 shadow-lg shadow-blue-500/20">
              {user.first_name ? user.first_name[0] : "P"}
            </div>
            <h3 className="text-base font-black text-slate-900">
              {user.first_name || user.username}
            </h3>
            <span className="text-xs text-slate-400 mt-1 mb-6">مشتری ویژه AutoVex</span>

            <div className="w-full space-y-3.5 text-right border-t border-slate-100 pt-5 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <User className="w-4 h-4 text-blue-600 shrink-0" />
                <span>نام کاربری:</span>
                <span className="font-bold mr-auto text-slate-900">{user.username}</span>
              </div>
              {user.phone && (
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>تلفن همراه:</span>
                  <span className="font-bold mr-auto text-slate-900 font-mono">
                    {toPersianDigits(user.phone)}
                  </span>
                </div>
              )}
              {user.email && (
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>ایمیل:</span>
                  <span className="font-bold mr-auto text-slate-900 truncate max-w-[150px]">{user.email}</span>
                </div>
              )}
              {user.savedAddress?.address && (
                <div className="flex items-start gap-2 text-slate-600 pt-2 border-t border-slate-100">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-slate-700 mb-0.5">آدرس پیش‌فرض ارسال:</span>
                    <span className="text-slate-500 text-[11px] leading-relaxed block">{user.savedAddress.address}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ستون چپ: تب‌های اصلی */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* کارت دسترسی سریع به علاقه‌مندی‌ها */}
            <div className="bg-gradient-to-r from-rose-500 to-rose-600 rounded-3xl p-6 text-white shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white fill-white" />
                </div>
                <div>
                  <h4 className="font-black text-base">لیست قطعات نشان‌شده شما</h4>
                  <p className="text-rose-100 text-xs mt-0.5">
                    تعداد: {toPersianDigits(wishlistItems.length)} قطعه ذخیره شده
                  </p>
                </div>
              </div>

              <Link
                href="/wishlist"
                className="bg-white text-rose-600 hover:bg-rose-50 font-black text-xs px-5 py-3 rounded-xl transition-all shadow-md active:scale-95"
              >
                مشاهده لیست
              </Link>
            </div>

            {/* کارت رهگیری و سفارشات */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
                  <PackageCheck className="w-5 h-5 text-blue-600" />
                  سفارشات اخیر
                </h3>
                <Link
                  href="/track-order"
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <Clock className="w-3.5 h-3.5" />
                  سامانه پیگیری آنلاین
                </Link>
              </div>

              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs leading-relaxed">
                کلیه سفارشات ثبت‌شده به صورت خودکار با بارنامه پستی و فاکتور رسمی در این بخش ثبت می‌گردند.
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  ضمانت سلامت فیزیکی قطعات و تعویض ۷ روزه
                </div>
                <Link href="/" className="font-bold text-slate-900 hover:text-blue-600 flex items-center gap-1">
                  خرید مجدد قطعات <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}

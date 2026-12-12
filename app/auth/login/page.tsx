"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/auth-store";
import { useToastStore } from "@/lib/toast-store";
import { Lock, Mail, Phone, User, ArrowRight, Loader2, ShieldCheck } from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const showToast = useToastStore((s) => s.showToast);

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  // فرم ورود
  const [loginData, setLoginData] = useState({ identifier: "", password: "" });

  // فرم ثبت نام
  const [registerData, setRegisterData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "ورود ناموفق بود");

      setUser(data.user);
      showToast({
        title: "خوش آمدید",
        message: `${data.user.first_name || data.user.username} با موفقیت وارد شدید.`,
        type: "success",
      });
      router.push("/account");
    } catch (err: any) {
      showToast({ title: "خطا در ورود", message: err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ایجاد حساب کاربری");

      setUser(data.user);
      showToast({
        title: "حساب کاربری ایجاد شد",
        message: "ثبت‌نام شما با موفقیت انجام شد.",
        type: "success",
      });
      router.push("/account");
    } catch (err: any) {
      showToast({ title: "خطا در ثبت نام", message: err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 relative" dir="rtl">
      
      {/* دکمه بازگشت به خانه */}
      <Link
        href="/"
        className="absolute top-6 right-6 inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
      >
        <ArrowRight className="w-4 h-4" /> بازگشت به صفحه اصلی
      </Link>

      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xl">
        
        {/* هدر باکس */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl mx-auto mb-3 shadow-lg shadow-blue-500/30">
            P
          </div>
          <h2 className="text-xl font-black text-slate-900">
            {isLogin ? "ورود به حساب کاربری" : "عضویت در AutoVex"}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isLogin ? "جهت مشاهده سوابق خرید و پیگیری سفارشات" : "ایجاد حساب در بزرگ‌ترین مرجع قطعات خودرو"}
          </p>
        </div>

        {/* سوئیچ تب‌ها */}
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isLogin ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            ورود به سیستم
          </button>
          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              !isLogin ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            ثبت‌نام جدید
          </button>
        </div>

        {isLogin ? (
          /* فرم ورود */
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">شماره موبایل یا ایمیل</label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  required
                  value={loginData.identifier}
                  onChange={(e) => setLoginData({ ...loginData, identifier: e.target.value })}
                  placeholder="0912... یا ایمیل"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl pr-10 pl-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all"
                />
                <User className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">رمز عبور</label>
              <div className="relative flex items-center">
                <input
                  type="password"
                  required
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl pr-10 pl-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all text-left"
                  dir="ltr"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-3.5 rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "ورود به حساب کاربری"}
            </button>
          </form>
        ) : (
          /* فرم ثبت نام */
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">نام و نام خانوادگی</label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  required
                  value={registerData.name}
                  onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                  placeholder="مثال: علی رضایی"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl pr-10 pl-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all"
                />
                <User className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">شماره موبایل</label>
              <div className="relative flex items-center">
                <input
                  type="tel"
                  required
                  value={registerData.phone}
                  onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                  placeholder="09123456789"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl pr-10 pl-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all text-left"
                  dir="ltr"
                />
                <Phone className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">ایمیل (اختیاری)</label>
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl pr-10 pl-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all text-left"
                  dir="ltr"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">کلمه عبور</label>
              <div className="relative flex items-center">
                <input
                  type="password"
                  required
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  placeholder="حداقل ۶ نویسه"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl pr-10 pl-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all text-left"
                  dir="ltr"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-3.5 rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "ثبت‌نام و عضویت"}
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          حفظ حریم خصوصی و امنیت داده‌ها
        </div>

      </div>
    </div>
  );
}

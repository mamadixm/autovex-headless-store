"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { useToastStore } from "@/lib/toast-store";
import { toPersianDigits, toEnglishDigits } from "@/lib/persian-utils";
import { Search, Package, Clock, CheckCircle2, Truck, AlertCircle, Loader2 } from "lucide-react";

export default function TrackOrderPage() {
  const showToast = useToastStore((s) => s.showToast);
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState<any | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = toEnglishDigits(orderId).trim();
    const cleanPhone = toEnglishDigits(phone).trim();

    if (!cleanId || !cleanPhone) {
      showToast({
        title: "اطلاعات ناقص",
        message: "لطفاً شماره سفارش و شماره موبایل را وارد نمایید.",
        type: "error",
      });
      return;
    }

    setLoading(true);
    setOrderData(null);

    try {
      // استعلام از API سفارشات ووکامرس
      const res = await fetch(`/api/orders/track?id=${cleanId}&phone=${cleanPhone}`);
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "سفارشی با این مشخصات یافت نشد.");
      }

      setOrderData(data.order);
      showToast({
        title: "سفارش پیدا شد",
        message: `سفارش #${toPersianDigits(cleanId)} در وضعیت ${data.order.statusTitle} قرار دارد.`,
        type: "success",
      });
    } catch (err: any) {
      showToast({
        title: "عدم تطابق سفارش",
        message: err.message,
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
          
          <div className="text-center max-w-md mx-auto mb-8">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Package className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-black text-slate-900">سامانه رهگیری لحظه‌ای سفارشات</h1>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              شماره سفارش دریافتی از ووکامرس و شماره موبایل ثبت‌شده در هنگام خرید را وارد کنید.
            </p>
          </div>

          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">شماره سفارش *</label>
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(toPersianDigits(e.target.value))}
                  placeholder="مثال: ۴۲"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all font-bold text-left"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">شماره موبایل خریدار *</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(toPersianDigits(e.target.value))}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all font-bold text-left"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-black py-3.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-600/20"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>در حال جستجو در انبار...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>استعلام وضعیت سفارش</span>
                </>
              )}
            </button>
          </form>

          {/* نتایج رهگیری */}
          {orderData && (
            <div className="mt-8 pt-8 border-t border-slate-100 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                <div>
                  <span className="text-[11px] text-slate-400 block">شماره سفارش:</span>
                  <span className="text-sm font-black text-slate-900">#{toPersianDigits(orderData.id)}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">مبلغ سفارش:</span>
                  <span className="text-sm font-black text-blue-600">
                    {toPersianDigits(Number(orderData.total).toLocaleString("fa-IR"))} تومان
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">وضعیت در سیستم:</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {orderData.statusTitle}
                  </span>
                </div>
              </div>

              {/* تایم‌لاین ارسال */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                  <Clock className="w-5 h-5 text-blue-600 mx-auto mb-1.5" />
                  <span className="font-bold text-slate-900 block">ثبت سفارش</span>
                  <span className="text-[10px] text-slate-500">انجام شده</span>
                </div>
                <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                  <Package className="w-5 h-5 text-emerald-600 mx-auto mb-1.5" />
                  <span className="font-bold text-slate-900 block">بسته‌بندی انبار</span>
                  <span className="text-[10px] text-emerald-600">آماده ارسال</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <Truck className="w-5 h-5 text-slate-400 mx-auto mb-1.5" />
                  <span className="font-bold text-slate-600 block">تحویل به پست</span>
                  <span className="text-[10px] text-slate-400">در نوبت پیک</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

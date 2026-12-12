"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { useToastStore } from "@/lib/toast-store";
import { Phone, MapPin, Mail, Clock, Send, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  const showToast = useToastStore((s) => s.showToast);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast({
      title: "پیام شما ارسال شد",
      message: "کارشناسان انبار مرکزی حداکثر تا ۲ ساعت کاری با شما تماس خواهند گرفت.",
      type: "success",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* اطلاعات ارتباطی */}
          <div className="bg-slate-900 text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl">
            <div>
              <h2 className="text-xl font-black mb-3 text-white">تماس با انبار مرکزی AutoVex</h2>
              <p className="text-xs text-slate-400 mb-8 leading-relaxed">
                جهت استعلام موجودی عمده، اصالت پارت‌نامبر و هماهنگی ارسال فوری درون شهری و باربری.
              </p>

              <div className="space-y-6 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-200">نشانی انبار و دفتر فروش:</span>
                    <span className="text-slate-400 leading-relaxed">تهران، میدان امام خمینی، خیابان ملت (چراغ‌برق)، کوچه کاوه، پلاک ۲۸</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-200">تلفن پشتیبانی و سفارش تلفنی:</span>
                    <span className="text-slate-400 font-bold" dir="ltr">۰۲۱-۸۸۸۸۹۹۹۹ / ۰۲۱-۳۳۹۹۰۰۱۱</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-200">ساعت کار انبار:</span>
                    <span className="text-slate-400">شنبه تا چهارشنبه ۹ الی ۱۸ | پنج‌شنبه ۹ الی ۱۴</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-800 flex items-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              تضمین پاسخگویی مستقیم کارشناسان فنی
            </div>
          </div>

          {/* فرم پیام آنلاین */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm">
            <h3 className="text-base font-black text-slate-900 mb-6">ارسال پیام یا استعلام قطعه خاص</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">نام شما *</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: علی حسینی"
                    className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all text-left"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">موضوع / مدل خودرو</label>
                <input
                  type="text"
                  placeholder="مثال: استعلام دیسک چرخ رنو ساندرو دنده‌ای"
                  className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">متن پیام یا پارت‌نامبر قطعه *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="مشخصات و سوالات خود را بنویسید..."
                  className="w-full bg-slate-50 text-sm rounded-xl p-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-8 rounded-xl text-xs transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-blue-600/20"
              >
                <Send className="w-4 h-4" />
                ارسال پیام به انبار
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
}

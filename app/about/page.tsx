import Link from "next/link";
import Header from "@/components/Header";
import {
  ShieldCheck,
  Truck,
  Wrench,
  Award,
  Users,
  Building2,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { toPersianDigits } from "@/lib/persian-utils";

export default function AboutPage() {
  const stats = [
    { value: "۱۵+", label: "سال سابقه در بازار چراغ‌برق" },
    { value: "۱۴,۰۰۰+", label: "تنوع پارت‌نامبر موجود در انبار" },
    { value: "۹۹.۴٪", label: "رضایت خریداران و مکانیک‌ها" },
    { value: "۲۴", label: "ساعت میانگین زمان تحویل سراسری" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        
        {/* هیرو بخش درباره ما */}
        <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl border border-slate-800">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold px-3 py-1.5 rounded-full mb-6">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              مرکز پخش قطعات اصلی و معتبر خودرو
            </div>
            
            <h1 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight mb-4">
              ما دغدغه کیفیت قطعه را از ذهن رانندگان حذف کرده‌ایم
            </h1>
            
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-8">
              مجموعه AutoVex از قلب بازار چراغ‌برق تهران و با هدف دسترسی مستقیم، بی‌واسطه و مطمئن رانندگان و تعمیرکاران سراسر کشور به قطعات اورجینال OEM متولد شد.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#products-list"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-3.5 rounded-2xl transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
              >
                مشاهده کاتالوگ قطعات
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/15 text-white text-xs font-bold px-6 py-3.5 rounded-2xl transition-colors backdrop-blur-md"
              >
                ارتباط با انبار مرکزی
              </Link>
            </div>
          </div>

          <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        </section>

        {/* آمار و دستاوردها */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm text-center flex flex-col justify-center"
            >
              <span className="text-2xl sm:text-3xl font-black text-blue-600 block mb-1">
                {item.value}
              </span>
              <span className="text-xs text-slate-500 font-bold">{item.label}</span>
            </div>
          ))}
        </section>

        {/* مأموریت و تعهدات */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">اصول کاری ما در AutoVex</h2>
            <p className="text-xs text-slate-400">۴ تعهد قطعی که بدون هیچ استثنایی به خریداران پایبند هستیم</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">اصالت ۱۰۰٪ فیزیکی و شرکتی</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  هیچ قطعه ریفربیشد (دست‌دوم بازسازی‌شده) یا بدون هولوگرام شرکتی وارد قفسه‌های انبار ما نمی‌شود.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">ارسال فوری با بسته‌بندی ایمن</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  قطعات حساسی مثل دیسک، چراغ و سنسورها با ضربه‌گیر چندلایه و کارتن ضخیم ارسال می‌شوند.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">گارانتی بازگشت وجه ۷ روزه</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  در صورت تایید عدم تطابق توسط مکانیک معتمد شما، مبلغ سفارش بدون معطلی عودت داده می‌شود.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                <Wrench className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">مشاوره تخصصی با شماره شاسی</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  تیم مهندسین فنی انبار آماده بررسی پارت‌نامبر بر مبنای شماره VIN خودروی شما هستند.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

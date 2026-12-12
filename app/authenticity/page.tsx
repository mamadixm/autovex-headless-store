import Header from "@/components/Header";
import { ShieldCheck, CheckCircle2, Award, FileText, QrCode } from "lucide-react";

export default function AuthenticityPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-8">
          
          <div className="text-center max-w-xl mx-auto">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black text-slate-900">ضمانت ۱۰۰٪ اصالت و سلامت فیزیکی قطعات</h1>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              تمامی قطعات ارائه شده در AutoVex مستقیماً از نمایندگی‌های مجاز وارداتی و تولیدکنندگان اصلی با برچسب و کد رهگیری تامین می‌شوند.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <QrCode className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-sm text-slate-900 mb-2">هولوگرام و بارکد اصالت</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                تمام قطعات دارای برچسب اختصاصی شرکتی با قابلیت استعلام آنلاین در سامانه جامع تجارت هستند.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <Award className="w-8 h-8 text-amber-600 mx-auto mb-3" />
              <h3 className="font-bold text-sm text-slate-900 mb-2">۷ روز ضمانت بازگشت</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                در صورت هرگونه مغایرت فنی یا عدم تایید مکانیک معتمد، وجه کالا بدون کسر هزینه مسترد می‌شود.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <FileText className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
              <h3 className="font-bold text-sm text-slate-900 mb-2">فاکتور رسمی معتبر</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                ارسال فاکتور معتبر با قید شماره سریال و مشخصات قطعه همراه با سفارش در بسته‌بندی امن.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

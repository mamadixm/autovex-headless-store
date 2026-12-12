"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ShieldCheck, CreditCard, Lock, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { toPersianDigits } from "@/lib/persian-utils";

function MockPaymentGatewayContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderId = searchParams.get("orderId");
  const amount = searchParams.get("amount") || "0";

  const [cardNumber, setCardNumber] = useState("");
  const [cvv2, setCvv2] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // ارسال تاییدیه پرداخت به API جهت تغییر وضعیت ووکامرس به processing
    try {
      const res = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          refId: "SHP-" + Math.floor(10000000 + Math.random() * 90000000),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push(`/payment/callback?status=success&orderId=${orderId}&refId=${data.refId}`);
      } else {
        router.push(`/payment/callback?status=failed&orderId=${orderId}&error=${data.error}`);
      }
    } catch {
      router.push(`/payment/callback?status=failed&orderId=${orderId}&error=خطای ارتباط با شبکه شتاب`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans" dir="rtl">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* هدر شاپرک */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-400 text-slate-950 font-black text-xl rounded-xl flex items-center justify-center">
              ش
            </div>
            <div>
              <h2 className="text-sm font-black">درگاه پرداخت اینترنتی به‌پرداخت شاپرک</h2>
              <span className="text-[10px] text-slate-400">اتصال امن به سوئیچ مرکزی بانک مرکزی</span>
            </div>
          </div>
          <Lock className="w-5 h-5 text-emerald-400" />
        </div>

        {/* فاکتور مبلغ */}
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block">پذیرنده: فروشگاه قطعات AutoVex</span>
            <span className="text-xs font-bold text-slate-700">شماره سفارش: #{toPersianDigits(orderId || 0)}</span>
          </div>
          <div className="text-left">
            <span className="text-xs text-slate-400 block">مبلغ قابل پرداخت:</span>
            <span className="text-lg font-black text-blue-600">
              {toPersianDigits(Number(amount).toLocaleString("fa-IR"))} تومان
            </span>
          </div>
        </div>

        {/* فرم کارت بانکی */}
        <form onSubmit={handlePay} className="p-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">شماره کارت (۱۶ رقم)</label>
            <input
              type="text"
              required
              maxLength={19}
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="۶۰۳۷ - ۹۹۱۸ - •••• - ••••"
              className="w-full h-11 bg-white border border-slate-200 rounded-xl px-4 text-center font-mono text-sm tracking-widest outline-none focus:border-blue-600"
              dir="ltr"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">کد CVV2</label>
              <input
                type="password"
                required
                maxLength={4}
                value={cvv2}
                onChange={(e) => setCvv2(e.target.value)}
                placeholder="•••"
                className="w-full h-11 bg-white border border-slate-200 rounded-xl px-4 text-center font-mono text-sm tracking-widest outline-none focus:border-blue-600"
                dir="ltr"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">رمز پویا / دوم</label>
              <input
                type="password"
                required
                maxLength={8}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••••"
                className="w-full h-11 bg-white border border-slate-200 rounded-xl px-4 text-center font-mono text-sm tracking-widest outline-none focus:border-blue-600"
                dir="ltr"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-black py-4 rounded-xl text-sm transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "پرداخت و تکمیل خرید"}
          </button>
        </form>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          رمزنگاری ۲۵۶ بیتی SSL بانکی
        </div>

      </div>
    </div>
  );
}

export default function MockPaymentGateway() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-100" />}>
      <MockPaymentGatewayContent />
    </Suspense>
  );
}

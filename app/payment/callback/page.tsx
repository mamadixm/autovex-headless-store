"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { CheckCircle2, XCircle, ArrowRight, Package } from "lucide-react";
import { toPersianDigits } from "@/lib/persian-utils";

function PaymentCallbackContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const orderId = searchParams.get("orderId");
  const refId = searchParams.get("refId");
  const error = searchParams.get("error");

  const isSuccess = status === "success";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xl text-center space-y-6">
          
          <div
            className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto shadow-lg ${
              isSuccess ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
            }`}
          >
            {isSuccess ? <CheckCircle2 className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
          </div>

          <div>
            <h1 className="text-xl font-black text-slate-900">
              {isSuccess ? "پرداخت با موفقیت انجام شد!" : "تراکنش ناموفق بود"}
            </h1>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              {isSuccess
                ? "سفارش شما در ووکامرس تایید شد و جهت بسته‌بندی به انبار ارسال گردید."
                : error || "پرداخت توسط بانک لغو شد یا موجودی حساب کافی نیست."}
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-xs space-y-2.5 border border-slate-100">
            <div className="flex justify-between text-slate-600">
              <span>شماره سفارش:</span>
              <span className="font-bold text-slate-900">#{toPersianDigits(orderId || 0)}</span>
            </div>
            {refId && (
              <div className="flex justify-between text-slate-600">
                <span>کد پیگیری شاپرک:</span>
                <span className="font-bold text-blue-600 font-mono" dir="ltr">{refId}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>وضعیت انبار:</span>
              <span className={`font-bold ${isSuccess ? "text-emerald-600" : "text-rose-600"}`}>
                {isSuccess ? "در حال پردازش در انبار" : "در انتظار پرداخت"}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/track-order"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-2xl text-xs transition-colors flex items-center justify-center gap-2"
            >
              <Package className="w-4 h-4" />
              رهگیری سفارش
            </Link>
            <Link
              href="/"
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-2xl text-xs transition-colors flex items-center justify-center gap-2"
            >
              بازگشت به فروشگاه
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}

export default function PaymentCallbackPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <PaymentCallbackContent />
    </Suspense>
  );
}

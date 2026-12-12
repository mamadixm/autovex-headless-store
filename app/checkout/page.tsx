"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { useCartStore } from "@/lib/cart-store";
import { useAuthStore } from "@/lib/auth-store";
import { useToastStore } from "@/lib/toast-store";
import {
  toPersianDigits,
  toEnglishDigits,
  isValidIranianMobile,
  isValidPostalCode,
} from "@/lib/persian-utils";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  CreditCard,
  Loader2,
  Lock,
  UserPlus,
  MapPin,
  Check,
  Tag,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { user, setUser, setSavedAddress } = useAuthStore();
  const showToast = useToastStore((s) => s.showToast);

  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useSavedAddress, setUseSavedAddress] = useState(true);

  // سیستم کوپن
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountValue: number } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "تهران",
    address: "",
    postalCode: "",
    notes: "",
  });

  const [password, setPassword] = useState("");

  useEffect(() => {
    setMounted(true);
    if (user) {
      if (user.savedAddress) {
        setFormData({
          ...user.savedAddress,
          notes: user.savedAddress.notes || "",
        });
      } else {
        setFormData((prev) => ({
          ...prev,
          name: user.first_name || "",
          phone: user.phone ? toPersianDigits(user.phone) : "",
        }));
      }
    }
  }, [user]);

  const handlePhoneChange = (val: string) => {
    const raw = toEnglishDigits(val).replace(/[^0-9]/g, "");
    if (raw.length <= 11) {
      setFormData({ ...formData, phone: toPersianDigits(raw) });
    }
  };

  const handlePostalCodeChange = (val: string) => {
    const raw = toEnglishDigits(val).replace(/[^0-9]/g, "");
    if (raw.length <= 10) {
      setFormData({ ...formData, postalCode: toPersianDigits(raw) });
    }
  };

  const totalPrice = getTotalPrice();
  const discount = appliedCoupon ? appliedCoupon.discountValue : 0;
  const shippingFee = totalPrice > 2000000 || totalPrice === 0 ? 0 : 65000;
  const finalPrice = Math.max(0, totalPrice - discount + shippingFee);

  // بررسی کوپن
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);

    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode, cartTotal: totalPrice }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setAppliedCoupon({ code: data.code, discountValue: data.discountValue });
      showToast({
        title: "کد تخفیف اعمال شد",
        message: `${toPersianDigits(data.discountValue.toLocaleString("fa-IR"))} تومان کسر گردید.`,
        type: "success",
      });
    } catch (err: any) {
      showToast({ title: "کد نامعتبر", message: err.message, type: "error" });
    } finally {
      setCouponLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      showToast({ title: "سبد خرید خالی است", message: "لطفاً محصولی اضافه کنید.", type: "error" });
      return;
    }

    const currentData = user?.savedAddress && useSavedAddress ? user.savedAddress : formData;

    if (!currentData.name.trim()) {
      showToast({ title: "اطلاعات ناقص", message: "نام و نام خانوادگی را وارد کنید.", type: "error" });
      return;
    }

    const rawPhone = toEnglishDigits(currentData.phone);
    if (!isValidIranianMobile(rawPhone)) {
      showToast({ title: "شماره نامعتبر", message: "شماره موبایل ۱۱ رقمی با ۰۹ وارد کنید.", type: "error" });
      return;
    }

    if (!currentData.address.trim()) {
      showToast({ title: "آدرس ناقص", message: "آدرس تحویل را وارد کنید.", type: "error" });
      return;
    }

    if (!user && !password) {
      showToast({ title: "تعیین رمز عبور", message: "یک کلمه عبور برای پیگیری تعیین فرمایید.", type: "error" });
      return;
    }

    setLoading(true);

    try {
      const payloadCustomer = {
        name: currentData.name,
        phone: rawPhone,
        city: currentData.city,
        address: currentData.address,
        postalCode: toEnglishDigits(currentData.postalCode || ""),
        notes: currentData.notes || "",
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: payloadCustomer,
          items,
          createAccount: !user,
          password: password || undefined,
          existingCustomerId: user?.id || null,
          couponCode: appliedCoupon?.code || null,
          discountAmount: discount,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ثبت سفارش");

      setSavedAddress(payloadCustomer);
      if (data.newUser) {
        setUser({ ...data.newUser, savedAddress: payloadCustomer });
      }

      clearCart();
      // هدایت فوری به درگاه پرداخت
      router.push(data.paymentUrl);
    } catch (err: any) {
      showToast({ title: "خطا در ثبت سفارش", message: err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 text-xs font-bold mb-6 transition-colors"
        >
          <ArrowRight className="w-4 h-4" /> بازگشت به سبد خرید
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            {/* انتخاب آدرس کاربر */}
            {mounted && user?.savedAddress && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  آدرس‌های ذخیره‌شده شما
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setUseSavedAddress(true)}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                      useSavedAddress ? "border-blue-600 bg-blue-50/30" : "border-slate-100 bg-slate-50"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-black text-slate-800">{user.savedAddress.name}</span>
                        {useSavedAddress && <Check className="w-4 h-4 text-blue-600" />}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{user.savedAddress.address}</p>
                    </div>
                    <span className="text-[11px] text-slate-400 mt-3" dir="ltr">
                      {toPersianDigits(user.savedAddress.phone)}
                    </span>
                  </div>

                  <div
                    onClick={() => setUseSavedAddress(false)}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-center text-center ${
                      !useSavedAddress ? "border-blue-600 bg-blue-50/30" : "border-slate-100 bg-slate-50"
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-700">+ ارسال به آدرس جدید</span>
                  </div>
                </div>
              </div>
            )}

            {/* فرم مشخصات */}
            {(!user?.savedAddress || !useSavedAddress) && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
                <h2 className="text-base font-black text-slate-900 mb-6 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-blue-600" />
                  مشخصات تحویل‌گیرنده و آدرس
                </h2>

                <form onSubmit={handleSubmit} id="checkout-form" className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">نام و نام خانوادگی *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="مثال: رضا محمدی"
                        className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">شماره موبایل *</label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all text-left font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">شهرستان</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">کد پستی (۱۰ رقم)</label>
                      <input
                        type="text"
                        value={formData.postalCode}
                        onChange={(e) => handlePostalCodeChange(e.target.value)}
                        placeholder="۱۲۳۴۵۶۷۸۹۰"
                        className="w-full h-11 bg-slate-50 text-sm rounded-xl px-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all text-left font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">آدرس دقیق پستی *</label>
                    <textarea
                      rows={3}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="خیابان اصلی، کوچه، پلاک و واحد..."
                      className="w-full bg-slate-50 text-sm rounded-xl p-4 border border-slate-200 outline-none focus:border-blue-600 focus:bg-white transition-all"
                    />
                  </div>

                  {mounted && !user && (
                    <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-100 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-black text-blue-900">
                        <UserPlus className="w-4 h-4 text-blue-600" />
                        ثبت‌نام خودکار جهت پیگیری وضعیت کالا
                      </div>
                      <div className="relative">
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="تعیین رمز عبور حساب (حداقل ۶ کاراکتر)"
                          className="w-full h-11 bg-white text-sm rounded-xl pr-4 pl-10 border border-blue-200 outline-none focus:border-blue-600 transition-all text-left"
                          dir="ltr"
                        />
                        <Lock className="w-4 h-4 text-blue-400 absolute left-3 top-3.5" />
                      </div>
                    </div>
                  )}
                </form>
              </div>
            )}

          </div>

          {/* فاکتور نهایی و کد تخفیف */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm h-fit space-y-6">
            <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-4">
              فاکتور نهایی قطعات
            </h3>

            {/* ورودی کد تخفیف */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">کد تخفیف دارید؟</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="مثال: OFF20"
                  className="flex-1 h-10 bg-slate-50 border border-slate-200 rounded-xl px-3 text-xs outline-none focus:border-blue-600 font-mono text-center uppercase"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={couponLoading}
                  className="h-10 px-4 bg-slate-900 hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  {couponLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "اعمال"}
                </button>
              </div>
              {appliedCoupon && (
                <div className="flex items-center justify-between text-xs text-emerald-600 font-bold bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">
                  <span className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    کوپن {appliedCoupon.code} فعال شد
                  </span>
                  <span>{toPersianDigits(appliedCoupon.discountValue.toLocaleString("fa-IR"))}- تومان</span>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-500 font-medium">
                <span>جمع اقلام:</span>
                <span>{toPersianDigits(totalPrice.toLocaleString("fa-IR"))} تومان</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>تخفیف اعمال‌شده:</span>
                  <span>{toPersianDigits(discount.toLocaleString("fa-IR"))}- تومان</span>
                </div>
              )}
              <div className="flex justify-between text-slate-500 font-medium">
                <span>هزینه بسته‌بندی و ارسال:</span>
                <span className={shippingFee === 0 ? "text-emerald-600 font-bold" : ""}>
                  {shippingFee === 0 ? "رایگان" : `${toPersianDigits(shippingFee.toLocaleString("fa-IR"))} تومان`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-100">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-blue-600 text-base">
                  {toPersianDigits(finalPrice.toLocaleString("fa-IR"))} تومان
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              onClick={handleSubmit}
              disabled={items.length === 0 || loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>در حال بررسی انبار و انتقال به درگاه...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  <span>اتصال به درگاه پرداخت شاپرک</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-medium text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              تضمین امنیت پرداخت شاپرک و گارانتی اصالت
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

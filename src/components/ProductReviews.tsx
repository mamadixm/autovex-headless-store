"use client";

import { useState, useEffect } from "react";
import { Star, ShieldCheck, User, MessageSquare, Send, Loader2, CheckCircle2 } from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { useToastStore } from "@/lib/toast-store";
import { toPersianDigits } from "@/lib/persian-utils";

interface Review {
  id: number;
  date_created: string;
  reviewer: string;
  review: string;
  rating: number;
  verified: boolean;
}

export default function ProductReviews({ productId }: { productId: number }) {
  const user = useAuthStore((s) => s.user);
  const showToast = useToastStore((s) => s.showToast);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // فرم ثبت نظر
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [name, setName] = useState(user?.first_name || "");
  const [email, setEmail] = useState(user?.email || "");

  // دریافت نظرات
  const fetchReviews = async () => {
    try {
      const res = await fetch(`/api/reviews?productId=${productId}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setReviews(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  useEffect(() => {
    if (user) {
      setName(user.first_name || user.username || "");
      setEmail(user.email || (user.phone ? `${user.phone}@autovex-shop.local` : ""));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || !name.trim() || !email.trim()) {
      showToast({
        title: "اطلاعات ناقص",
        message: "لطفاً نام، ایمیل و دیدگاه خود را وارد کنید.",
        type: "error",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          reviewer: name,
          reviewer_email: email,
          review: comment,
          rating,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ثبت نظر");

      showToast({
        title: "دیدگاه ثبت شد",
        message: "دیدگاه شما با موفقیت ثبت شد و پس از تایید مدیر نمایش داده می‌شود.",
        type: "success",
      });

      setComment("");
      fetchReviews();
    } catch (err: any) {
      showToast({ title: "خطا", message: err.message, type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm mt-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-8">
        <div>
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            نظرات و تجربیات خریداران
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            بررسی فنی و نظرات مشتریانی که این قطعه را تست کرده‌اند
          </p>
        </div>

        <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-2xl text-xs font-bold w-fit">
          <span>{toPersianDigits(reviews.length)} دیدگاه ثبت شده</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* لیست نظرات */}
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center p-12 text-slate-400 text-xs">
              <Loader2 className="w-5 h-5 animate-spin ml-2 text-blue-600" />
              در حال دریافت نظرات...
            </div>
          ) : reviews.length === 0 ? (
            <div className="p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center text-slate-400 text-xs leading-relaxed">
              هنوز نظری برای این قطعه ثبت نشده است. اولین نفری باشید که تجربه خود را می‌نویسد!
            </div>
          ) : (
            reviews.map((rev) => {
              const reviewDate = new Date(rev.date_created).toLocaleDateString("fa-IR");
              const cleanReview = rev.review.replace(/<[^>]+>/g, "");

              return (
                <div
                  key={rev.id}
                  className="p-5 rounded-2xl border border-slate-100 bg-slate-50/60 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-xs text-slate-900 block">{rev.reviewer}</span>
                        <span className="text-[10px] text-slate-400">{toPersianDigits(reviewDate)}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* بج رسمی خریدار واقعی */}
                      {rev.verified ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          خریدار این کالا
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                          کاربر مهمان
                        </span>
                      )}

                      {/* ستاره‌ها */}
                      <div className="flex items-center gap-0.5 text-amber-400" dir="ltr">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= rev.rating ? "fill-amber-400" : "text-slate-200 fill-slate-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed pr-10">{cleanReview}</p>
                </div>
              );
            })
          )}
        </div>

        {/* فرم ارسال دیدگاه */}
        <div className="bg-slate-50/70 p-6 rounded-3xl border border-slate-200/80 h-fit space-y-4">
          <h4 className="text-sm font-black text-slate-900">دیدگاه خود را بنویسید</h4>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* انتخاب امتیاز */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">امتیاز شما به کیفیت قطعه:</label>
              <div className="flex items-center gap-1.5" dir="ltr">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    className="p-1 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        s <= rating ? "fill-amber-400 text-amber-400" : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">نام و نام خانوادگی *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: سهراب مرادی"
                className="w-full h-10 bg-white text-xs rounded-xl px-3 border border-slate-200 outline-none focus:border-blue-600 transition-all"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                ایمیل (جهت احراز وضعیت خرید) *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full h-10 bg-white text-xs rounded-xl px-3 border border-slate-200 outline-none focus:border-blue-600 transition-all text-left"
                dir="ltr"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">متن دیدگاه یا بررسی تجربی *</label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="نقاط قوت، نحوه نصب، صدای لنت، نرمی کلاچ و..."
                className="w-full bg-white text-xs rounded-xl p-3 border border-slate-200 outline-none focus:border-blue-600 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>در حال ارسال به انبار...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>ثبت و ارسال دیدگاه</span>
                </>
              )}
            </button>
          </form>

          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 pt-2 border-t border-slate-200/60">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            نظرات پس از بررسی واحد کنترل کیفیت منتشر می‌شوند.
          </div>
        </div>

      </div>
    </section>
  );
}

import Link from "next/link";
import Header from "@/components/Header";
import { BookOpen, Calendar, Clock, ChevronLeft, User } from "lucide-react";
import { toPersianDigits } from "@/lib/persian-utils";

async function getBlogPosts() {
  const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
  const user = process.env.WP_ADMIN_USER || "admin";
  const pass = process.env.WP_ADMIN_PASS || "admin1234";
  const auth = Buffer.from(`${user}:${pass}`).toString("base64");

  try {
    // پیدا کردن دسته faq جهت مستثنی کردن آن از وبلاگ
    const catRes = await fetch(`${baseUrl}/wp-json/wp/v2/categories?slug=faq`, {
      cache: "no-store",
      headers: { Authorization: `Basic ${auth}` },
    });
    const categories = await catRes.json();
    const faqId = categories?.[0]?.id;

    // دریافت نوشته‌ها به همراه تصاویر شاخص (_embed)
    const excludeQuery = faqId ? `&categories_exclude=${faqId}` : "";
    const res = await fetch(`${baseUrl}/wp-json/wp/v2/posts?per_page=20&_embed${excludeQuery}`, {
      cache: "no-store",
      headers: { Authorization: `Basic ${auth}` },
    });

    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error("خطا در واکشی وبلاگ:", err);
    return [];
  }
}

export default async function BlogArchivePage() {
  const posts = await getBlogPosts();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* هدر وبلاگ */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm">
            <BookOpen className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">مجله تخصصی خودرو و قطعات یدکی</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            راهنمای جامع نگهداری، تشخیص اصالت قطعات، زمان تعویض لنت، دیسک و صفحه و آموزش‌های فنی
          </p>
        </div>

        {/* لیست مقالات */}
        {posts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-400 border border-slate-200">
            هنوز مقاله‌ای در وبلاگ منتشر نشده است. با ارسال نوشته جدید در پیشخوان وردپرس، مقالات در این بخش قرار می‌گیرند.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: any) => {
              const imageSrc = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null;
              const title = post.title?.rendered?.replace(/<[^>]+>/g, "") || "مقاله آموزشی";
              const excerpt = post.excerpt?.rendered?.replace(/<[^>]+>/g, "").trim().slice(0, 130) + "...";
              const postDate = new Date(post.date).toLocaleDateString("fa-IR");

              return (
                <article
                  key={post.id}
                  className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 group"
                >
                  <div>
                    {/* تصویر شاخص */}
                    <Link href={`/blog/${post.slug || post.id}`} className="block relative h-52 bg-slate-100 overflow-hidden">
                      {imageSrc ? (
                        <img
                          src={imageSrc}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-bold">
                          تصویر مقاله
                        </div>
                      )}
                      <span className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full">
                        آموزش فنی
                      </span>
                    </Link>

                    {/* محتوای متنی کارت */}
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-[11px] text-slate-400 mb-3">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-blue-500" />
                          {toPersianDigits(postDate)}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-blue-500" />
                          ۵ دقیقه مطالعه
                        </span>
                      </div>

                      <Link href={`/blog/${post.slug || post.id}`}>
                        <h2 className="font-black text-slate-900 text-base leading-snug group-hover:text-blue-600 transition-colors line-clamp-2 mb-3">
                          {title}
                        </h2>
                      </Link>

                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {excerpt}
                      </p>
                    </div>
                  </div>

                  {/* فوتر کارت */}
                  <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <span>کارشناس فنی</span>
                    </div>

                    <Link
                      href={`/blog/${post.slug || post.id}`}
                      className="text-xs font-black text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                    >
                      ادامه مطلب <ChevronLeft className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

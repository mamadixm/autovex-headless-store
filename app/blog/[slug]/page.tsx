import Link from "next/link";
import Header from "@/components/Header";
import { ArrowRight, Calendar, Clock, User, Share2, BookOpen } from "lucide-react";
import { toPersianDigits } from "@/lib/persian-utils";

async function getSinglePost(slugOrId: string) {
  const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
  const user = process.env.WP_ADMIN_USER || "admin";
  const pass = process.env.WP_ADMIN_PASS || "admin1234";
  const auth = Buffer.from(`${user}:${pass}`).toString("base64");

  try {
    const res = await fetch(`${baseUrl}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slugOrId)}&_embed`, {
      cache: "no-store",
      headers: { Authorization: `Basic ${auth}` },
    });

    const posts = await res.json();
    if (posts && posts.length > 0) return posts[0];

    // جستجو بر اساس ID
    const resById = await fetch(`${baseUrl}/wp-json/wp/v2/posts/${slugOrId}?_embed`, {
      cache: "no-store",
      headers: { Authorization: `Basic ${auth}` },
    });
    if (resById.ok) return await resById.json();

    return null;
  } catch (err) {
    console.error("خطا در واکشی مقاله:", err);
    return null;
  }
}

export default async function SingleBlogPage({ params }: { params: { slug: string } }) {
  const post = await getSinglePost(params.slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800" dir="rtl">
        <Header />
        <div className="max-w-md mx-auto my-20 p-8 bg-white rounded-3xl text-center border border-slate-200">
          <h2 className="font-black text-slate-900 text-lg mb-2">مقاله یافت نشد</h2>
          <p className="text-xs text-slate-400 mb-6">احتمالاً این مطلب حذف شده یا تغییر مسیر داده است.</p>
          <Link href="/blog" className="inline-block bg-blue-600 text-white text-xs font-bold px-6 py-3 rounded-xl">
            بازگشت به مجله
          </Link>
        </div>
      </div>
    );
  }

  const title = post.title?.rendered?.replace(/<[^>]+>/g, "") || "";
  const content = post.content?.rendered || "";
  const imageSrc = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null;
  const postDate = new Date(post.date).toLocaleDateString("fa-IR");

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 text-xs font-bold mb-6 transition-colors"
        >
          <ArrowRight className="w-4 h-4" /> بازگشت به مقالات مجله
        </Link>

        <article className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          
          {/* هدر مقاله */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-50 text-blue-600 text-[10px] font-black px-3 py-1 rounded-full">
                مقاله تخصصی
              </span>
            </div>

            <h1 className="text-xl sm:text-3xl font-black text-slate-900 leading-snug mb-4">
              {title}
            </h1>

            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400 border-b border-slate-100 pb-6">
              <span className="flex items-center gap-1.5 font-medium text-slate-600">
                <User className="w-4 h-4 text-blue-500" />
                تحریریه فنی AutoVex
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-500" />
                {toPersianDigits(postDate)}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-500" />
                زمان مطالعه: ۵ دقیقه
              </span>
            </div>
          </div>

          {/* تصویر شاخص با کیفیت */}
          {imageSrc && (
            <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 shadow-sm">
              <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* بدنه محتوا با تایپوگرافی استاندارد */}
          <div
            className="prose prose-slate max-w-none text-sm leading-loose text-slate-700 pt-4
              [&>h2]:text-lg [&>h2]:font-black [&>h2]:text-slate-900 [&>h2]:mt-8 [&>h2]:mb-4
              [&>h3]:text-base [&>h3]:font-black [&>h3]:text-slate-800 [&>h3]:mt-6 [&>h3]:mb-3
              [&>p]:mb-4 [&>p]:leading-relaxed
              [&>ul]:list-disc [&>ul]:pr-6 [&>ul]:mb-4
              [&>ol]:list-decimal [&>ol]:pr-6 [&>ol]:mb-4
              [&>img]:rounded-2xl [&>img]:my-6 [&>img]:mx-auto"
            dangerouslySetInnerHTML={{ __html: content }}
          />

          {/* اشتراک‌گذاری و بازگشت */}
          <div className="border-t border-slate-100 pt-6 mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-bold text-slate-500">
              این مطلب برای شما مفید بود؟ نظر خود را با ما در میان بگذارید.
            </div>

            <Link
              href="/blog"
              className="bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              سایر مقالات مجله
            </Link>
          </div>

        </article>
      </main>
    </div>
  );
}

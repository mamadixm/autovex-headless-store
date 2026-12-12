import Link from "next/link";
import { BookOpen, ChevronLeft, Calendar, ArrowLeft } from "lucide-react";
import { toPersianDigits } from "@/lib/persian-utils";

export default function HomeBlogSection({ posts }: { posts: any[] }) {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 text-blue-600 text-xs font-black mb-1">
            <BookOpen className="w-4 h-4" />
            مجله خودرو AutoVex
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">آخرین آموزش‌ها و راهنمای انتخاب قطعات</h2>
        </div>

        <Link
          href="/blog"
          className="text-xs font-black text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-blue-50 px-4 py-2.5 rounded-xl transition-colors"
        >
          مشاهده همه مقالات
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.slice(0, 3).map((post) => {
          const imageSrc = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null;
          const title = post.title?.rendered?.replace(/<[^>]+>/g, "") || "مقاله آموزشی";
          const postDate = new Date(post.date).toLocaleDateString("fa-IR");

          return (
            <article
              key={post.id}
              className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all group"
            >
              <div>
                <Link href={`/blog/${post.slug || post.id}`} className="block h-44 bg-slate-100 overflow-hidden">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                      مجله خودرو
                    </div>
                  )}
                </Link>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    <span>{toPersianDigits(postDate)}</span>
                  </div>

                  <Link href={`/blog/${post.slug || post.id}`}>
                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-relaxed">
                      {title}
                    </h3>
                  </Link>
                </div>
              </div>

              <div className="p-5 pt-0">
                <Link
                  href={`/blog/${post.slug || post.id}`}
                  className="text-xs font-black text-blue-600 inline-flex items-center gap-1 hover:underline"
                >
                  مطالعه کامل مطلب <ChevronLeft className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

import Header from "@/components/Header";
import FAQClientList from "@/components/FAQClientList";
import { HelpCircle } from "lucide-react";

async function getFAQs() {
  const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
  const user = process.env.WP_ADMIN_USER || "admin";
  const pass = process.env.WP_ADMIN_PASS || "admin1234";
  const auth = Buffer.from(`${user}:${pass}`).toString("base64");

  try {
    // ۱. یافتن شناسه دسته faq
    const catRes = await fetch(`${baseUrl}/wp-json/wp/v2/categories?slug=faq`, {
      cache: "no-store",
      headers: { Authorization: `Basic ${auth}` },
    });
    const categories = await catRes.json();
    const faqCategoryId = categories?.[0]?.id;

    if (!faqCategoryId) return [];

    // ۲. دریافت فقط و فقط نوشته‌های همین دسته
    const res = await fetch(
      `${baseUrl}/wp-json/wp/v2/posts?categories=${faqCategoryId}&per_page=50`,
      {
        cache: "no-store",
        headers: { Authorization: `Basic ${auth}` },
      }
    );

    if (!res.ok) return [];
    const posts = await res.json();

    return posts.map((post: any) => ({
      id: post.id,
      q: post.title?.rendered ? post.title.rendered.replace(/<[^>]+>/g, "") : "",
      a: post.content?.rendered ? post.content.rendered.replace(/<[^>]+>/g, "").trim() : "",
    }));
  } catch (error) {
    console.error("خطا در واکشی سوالات متداول از وردپرس:", error);
    return [];
  }
}

export default async function FAQPage() {
  const wpFAQs = await getFAQs();

  const defaultFaqs = [
    {
      id: 1,
      q: "چگونه می‌توانم از اصالت قطعه مطمئن شوم؟",
      a: "تمامی قطعات ارائه شده با هولوگرام معتبر شرکتی، هولوگرام واردکننده رسمی و ضمانت سلامت فنی ارسال می‌شوند. شما می‌توانید شماره سریال قطعه را در سامانه جامع تجارت استعلام بفرمایید.",
    },
    {
      id: 2,
      q: "ارسال کالا به شهرستان‌ها چقدر زمان می‌برد؟",
      a: "سفارش‌های تهران همان روز توسط پیک ارسال می‌شوند. سفارش‌های سایر استان‌ها حداکثر ظرف ۲۴ ساعت بسته‌بندی شده و با تیپاکس، باربری یا پست پیشتاز ظرف ۲۴ تا ۴۸ ساعت کاری تحویل داده می‌شوند.",
    },
    {
      id: 3,
      q: "آیا امکان بازگرداندن قطعه در صورت عدم تطابق وجود دارد؟",
      a: "بله، در صورتی که قطعه نصب نشده باشد و بسته‌بندی آن مخدوش نباشد، تا ۷ روز کاری امکان تعویض یا بازگشت کامل وجه با فاکتور معتبر وجود دارد.",
    },
    {
      id: 4,
      q: "چگونه وضعیت سفارش خود را پیگیری کنم؟",
      a: "کافی است با داشتن شماره سفارش که در فاکتور به شما داده شده، به بخش «پیگیری سفارش» در بالای سایت مراجعه کرده و با وارد کردن شماره موبایل آخرین وضعیت بسته خود را ببینید.",
    },
  ];

  const items = wpFAQs.length > 0 ? wpFAQs : defaultFaqs;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased" dir="rtl">
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <HelpCircle className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-slate-900">پرسش‌های متداول مشتریان</h1>
          <p className="text-xs text-slate-500 mt-2">
            پاسخ به سوالات متداول با تفکیک اختصاصی از مقالات و اخبار وبلاگ
          </p>
        </div>

        <FAQClientList items={items} />
      </main>
    </div>
  );
}

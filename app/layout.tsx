import type { Metadata } from "next";
import "./globals.css";
import ToastContainer from "@/components/ToastContainer";
import MobileBottomNav from "@/components/MobileBottomNav";

export const metadata: Metadata = {
  title: "AutoVex | فروشگاه تخصصی لوازم یدکی و قطعات خودرو",
  description: "بزرگ‌ترین هایپرمارکت قطعات اصلی خودروهای داخلی و وارداتی با ضمانت اصالت و ارسال اکسپرس",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-slate-50 text-slate-800 antialiased font-sans selection:bg-blue-600 selection:text-white">
        {children}
        <ToastContainer />
        <MobileBottomNav />
      </body>
    </html>
  );
}

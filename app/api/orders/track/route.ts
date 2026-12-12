import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const phone = searchParams.get("phone");

    if (!id || !phone) {
      return NextResponse.json({ error: "شماره سفارش و موبایل الزامی است." }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
    const user = process.env.WP_ADMIN_USER || "admin";
    const pass = process.env.WP_ADMIN_PASS || "admin1234";
    const auth = Buffer.from(`${user}:${pass}`).toString("base64");

    const res = await fetch(`${baseUrl}/wp-json/wc/v3/orders/${id}`, {
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json({ error: "سفارشی با این شماره در سیستم یافت نشد." }, { status: 404 });
    }

    const order = await res.json();
    const cleanBillingPhone = (order.billing?.phone || "").replace(/[^0-9]/g, "");
    const cleanInputPhone = phone.replace(/[^0-9]/g, "");

    if (!cleanBillingPhone.endsWith(cleanInputPhone.slice(-8))) {
      return NextResponse.json({ error: "شماره موبایل وارد شده با خریدار سفارش تطابق ندارد." }, { status: 403 });
    }

    const statusMap: Record<string, string> = {
      pending: "در انتظار پرداخت / تایید",
      processing: "در حال پردازش در انبار مرکزی",
      "on-hold": "در انتظار بررسی مدارک",
      completed: "تکمیل شده و تحویل گردیده",
      cancelled: "لغو شده",
      refunded: "مسترد شده",
    };

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        total: order.total,
        status: order.status,
        statusTitle: statusMap[order.status] || order.status,
        date_created: order.date_created,
        itemsCount: order.line_items?.length || 0,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "خطای سرور رهگیری" }, { status: 500 });
  }
}

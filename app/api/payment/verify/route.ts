import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { orderId, refId } = await req.json();

    if (!orderId) {
      return NextResponse.json({ error: "شماره سفارش نامعتبر است." }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
    const user = process.env.WP_ADMIN_USER || "admin";
    const pass = process.env.WP_ADMIN_PASS || "admin1234";
    const auth = Buffer.from(`${user}:${pass}`).toString("base64");

    // تغییر وضعیت سفارش به processing و ثبت تراکنش
    const res = await fetch(`${baseUrl}/wp-json/wc/v3/orders/${orderId}`, {
      method: "PUT",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        status: "processing",
        set_paid: true,
        transaction_id: refId,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "خطا در ثبت وضعیت ووکامرس" }, { status: res.status });
    }

    return NextResponse.json({ success: true, refId });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { code, cartTotal } = await req.json();

    if (!code || !code.trim()) {
      return NextResponse.json({ error: "کد تخفیف را وارد کنید." }, { status: 400 });
    }

    const cleanCode = code.trim().toLowerCase();
    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
    const user = process.env.WP_ADMIN_USER || "admin";
    const pass = process.env.WP_ADMIN_PASS || "admin1234";
    const auth = Buffer.from(`${user}:${pass}`).toString("base64");

    const res = await fetch(`${baseUrl}/wp-json/wc/v3/coupons?code=${encodeURIComponent(cleanCode)}`, {
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    const coupons = await res.json();

    if (!Array.isArray(coupons) || coupons.length === 0) {
      return NextResponse.json({ error: "کد تخفیف وارد شده معتبر نیست یا منقضی شده است." }, { status: 404 });
    }

    const coupon = coupons[0];
    const discountType = coupon.discount_type; // percent | fixed_cart
    const amount = Number(coupon.amount) || 0;
    let discountValue = 0;

    if (discountType === "percent") {
      discountValue = Math.round((Number(cartTotal) * amount) / 100);
    } else {
      discountValue = amount;
    }

    return NextResponse.json({
      success: true,
      code: coupon.code,
      discountType,
      amount,
      discountValue,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "خطای بررسی کوپن" }, { status: 500 });
  }
}

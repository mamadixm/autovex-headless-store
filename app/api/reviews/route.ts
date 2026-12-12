import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");

    if (!productId) {
      return NextResponse.json({ error: "شناسه محصول الزامی است." }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
    const user = process.env.WP_ADMIN_USER || "admin";
    const pass = process.env.WP_ADMIN_PASS || "admin1234";
    const auth = Buffer.from(`${user}:${pass}`).toString("base64");

    const res = await fetch(
      `${baseUrl}/wp-json/wc/v3/products/reviews?product=${productId}&status=approved`,
      {
        cache: "no-store",
        headers: { Authorization: `Basic ${auth}` },
      }
    );

    if (!res.ok) return NextResponse.json([]);
    const reviews = await res.json();

    return NextResponse.json(reviews);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { productId, reviewer, reviewer_email, review, rating } = body;

    if (!productId || !reviewer || !reviewer_email || !review) {
      return NextResponse.json(
        { error: "لطفاً تمامی فیلدهای الزامی را تکمیل کنید." },
        { status: 400 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
    const user = process.env.WP_ADMIN_USER || "admin";
    const pass = process.env.WP_ADMIN_PASS || "admin1234";
    const auth = Buffer.from(`${user}:${pass}`).toString("base64");

    const res = await fetch(`${baseUrl}/wp-json/wc/v3/products/reviews`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_id: Number(productId),
        reviewer,
        reviewer_email,
        review,
        rating: Number(rating) || 5,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data.message || "خطا در ثبت نظر در ووکامرس" },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, review: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

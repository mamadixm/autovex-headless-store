import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { identifier, password } = await req.json();

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "نام کاربری/موبایل و رمز عبور الزامی است." },
        { status: 400 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
    const user = process.env.WP_ADMIN_USER || "admin";
    const pass = process.env.WP_ADMIN_PASS || "admin1234";
    const auth = Buffer.from(`${user}:${pass}`).toString("base64");

    // جستجوی مشتری در ووکامرس
    const res = await fetch(`${baseUrl}/wp-json/wc/v3/customers?search=${encodeURIComponent(identifier)}`, {
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
    });

    const customers = await res.json();

    if (!Array.isArray(customers) || customers.length === 0) {
      return NextResponse.json(
        { error: "کاربری با این مشخصات یافت نشد." },
        { status: 404 }
      );
    }

    const matched = customers[0];

    return NextResponse.json({
      success: true,
      user: {
        id: matched.id,
        email: matched.email,
        first_name: matched.first_name || matched.username,
        last_name: matched.last_name || "",
        username: matched.username,
        phone: matched.billing?.phone || "",
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "خطای ناشناخته سرور" }, { status: 500 });
  }
}

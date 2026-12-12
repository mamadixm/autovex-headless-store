import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, phone, email, password } = await req.json();

    const cleanPhone = phone?.trim();
    const cleanEmail = email?.trim().toLowerCase();

    if (!name?.trim() || !cleanPhone || !password) {
      return NextResponse.json(
        { error: "نام، شماره موبایل و رمز عبور الزامی هستند." },
        { status: 400 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
    const user = process.env.WP_ADMIN_USER || "admin";
    const pass = process.env.WP_ADMIN_PASS || "admin1234";
    const auth = Buffer.from(`${user}:${pass}`).toString("base64");

    // ۱. بررسی یکتایی شماره موبایل در ووکامرس
    const checkPhoneRes = await fetch(
      `${baseUrl}/wp-json/wc/v3/customers?search=${encodeURIComponent(cleanPhone)}`,
      {
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
      }
    );

    const existingUsers = await checkPhoneRes.json();
    if (Array.isArray(existingUsers) && existingUsers.length > 0) {
      const isDuplicate = existingUsers.some(
        (u) => u.username === cleanPhone || u.billing?.phone === cleanPhone || (cleanEmail && u.email === cleanEmail)
      );

      if (isDuplicate) {
        return NextResponse.json(
          { error: "این شماره موبایل یا ایمیل قبلاً در سیستم ثبت‌نام شده است. لطفاً وارد شوید." },
          { status: 409 }
        );
      }
    }

    // ساخت ساختار استاندارد حساب
    const finalUsername = cleanPhone;
    const finalEmail = cleanEmail || `${cleanPhone}@autovex-shop.local`;

    const customerPayload = {
      email: finalEmail,
      first_name: name.trim(),
      username: finalUsername,
      password: password,
      billing: {
        first_name: name.trim(),
        phone: cleanPhone,
      },
    };

    // ۲. ارسال درخواست ایجاد کاربر به ووکامرس
    const res = await fetch(`${baseUrl}/wp-json/wc/v3/customers`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(customerPayload),
    });

    const data = await res.json();

    if (!res.ok) {
      let errorMsg = "خطا در ایجاد حساب کاربری.";
      if (data.code === "registration-error-username-exists" || data.code === "registration-error-email-exists") {
        errorMsg = "کاربری با این شماره یا ایمیل از قبل وجود دارد.";
      } else if (data.message) {
        errorMsg = data.message;
      }
      return NextResponse.json({ error: errorMsg }, { status: res.status });
    }

    return NextResponse.json({
      success: true,
      user: {
        id: data.id,
        email: data.email,
        first_name: data.first_name,
        last_name: data.last_name || "",
        username: data.username,
        phone: cleanPhone,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "خطای ناشناخته در سرور ثبت‌نام" },
      { status: 500 }
    );
  }
}

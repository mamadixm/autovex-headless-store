import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customer, items, createAccount, password, existingCustomerId, couponCode, discountAmount } = body;

    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
    const user = process.env.WP_ADMIN_USER || "admin";
    const pass = process.env.WP_ADMIN_PASS || "admin1234";
    const auth = Buffer.from(`${user}:${pass}`).toString("base64");

    // ۱. بررسی هم‌زمانی موجودی انبار (Stock Concurrency Guard)
    for (const item of items) {
      const prodRes = await fetch(`${baseUrl}/wp-json/wc/v3/products/${item.id}`, {
        headers: { Authorization: `Basic ${auth}` },
        cache: "no-store",
      });
      if (prodRes.ok) {
        const prodData = await prodRes.json();
        if (prodData.manage_stock && typeof prodData.stock_quantity === "number") {
          if (prodData.stock_quantity < item.quantity) {
            return NextResponse.json(
              {
                error: `موجودی قطعه «${prodData.name}» کافی نیست (موجودی فعلی: ${prodData.stock_quantity} عدد).`,
              },
              { status: 409 }
            );
          }
        } else if (prodData.stock_status === "outofstock") {
          return NextResponse.json(
            { error: `قطعه «${prodData.name}» در انبار به اتمام رسیده است.` },
            { status: 409 }
          );
        }
      }
    }

    let finalCustomerId = existingCustomerId || 0;
    let newUserProfile = null;

    // ثبت حساب خودکار
    if (!finalCustomerId && createAccount && password) {
      const cleanPhone = customer.phone.trim();
      const customerPayload = {
        email: `${cleanPhone}@autovex-shop.local`,
        first_name: customer.name.trim(),
        username: cleanPhone,
        password: password,
        billing: {
          first_name: customer.name.trim(),
          phone: cleanPhone,
          address_1: customer.address,
          city: customer.city,
          postcode: customer.postalCode,
        },
      };

      const userRes = await fetch(`${baseUrl}/wp-json/wc/v3/customers`, {
        method: "POST",
        headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
        body: JSON.stringify(customerPayload),
      });

      if (userRes.ok) {
        const createdUser = await userRes.json();
        finalCustomerId = createdUser.id;
        newUserProfile = {
          id: createdUser.id,
          email: createdUser.email,
          first_name: createdUser.first_name,
          username: createdUser.username,
          phone: cleanPhone,
        };
      }
    }

    const lineItems = items.map((i: any) => ({
      product_id: parseInt(String(i.id), 10),
      quantity: parseInt(String(i.quantity), 10) || 1,
    }));

    const couponLines = couponCode ? [{ code: couponCode }] : [];

    const orderPayload: any = {
      customer_id: finalCustomerId,
      payment_method: "online_gateway",
      payment_method_title: "درگاه پرداخت آنلاین شاپرک",
      set_paid: false,
      billing: {
        first_name: customer.name || "مشتری",
        address_1: customer.address || "",
        city: customer.city || "تهران",
        postcode: customer.postalCode || "",
        country: "IR",
        phone: customer.phone || "",
      },
      shipping: {
        first_name: customer.name || "مشتری",
        address_1: customer.address || "",
        city: customer.city || "تهران",
        postcode: customer.postalCode || "",
        country: "IR",
      },
      line_items: lineItems,
      coupon_lines: couponLines,
      customer_note: customer.notes || "",
    };

    const res = await fetch(`${baseUrl}/wp-json/wc/v3/orders`, {
      method: "POST",
      headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
      body: JSON.stringify(orderPayload),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json({ error: data.message || "خطا در ثبت فاکتور ووکامرس" }, { status: res.status });
    }

    return NextResponse.json({
      success: true,
      orderId: data.id,
      total: data.total,
      newUser: newUserProfile,
      paymentUrl: `/payment/gateway?orderId=${data.id}&amount=${data.total}`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "خطای ناشناخته سرور" }, { status: 500 });
  }
}

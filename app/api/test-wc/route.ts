import { NextResponse } from "next/server";

export async function GET() {
  const BASE_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
  const USER = process.env.WP_ADMIN_USER || "admin";
  const PASS = process.env.WP_ADMIN_PASS || "admin1234";

  const authHeader = "Basic " + Buffer.from(`${USER}:${PASS}`).toString("base64");
  const url = `${BASE_URL}/wp-json/wc/v3/products`;

  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
    });

    const status = res.status;
    const rawText = await res.text();
    let data;
    try {
      data = JSON.parse(rawText);
    } catch {
      data = rawText;
    }

    return NextResponse.json({
      targetUrl: url,
      httpStatus: status,
      rawResponse: data,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

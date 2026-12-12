export interface Product {
  id: number;
  name: string;
  slug: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  images: { id: number; src: string; alt: string }[];
  categories: { id: number; name: string; slug: string }[];
  stock_status: string;
}

const BASE_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://localhost:10003";
const USER = process.env.WP_ADMIN_USER || "admin";
const PASS = process.env.WP_ADMIN_PASS || "admin1234";

const authHeader = "Basic " + Buffer.from(`${USER}:${PASS}`).toString("base64");

export async function getPublishedProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${BASE_URL}/wp-json/wc/v3/products?status=publish&per_page=20`, {
      cache: "no-store",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      console.error(`خطا در واکشی محصولات: ${res.statusText}`);
      return [];
    }

    return await res.json();
  } catch (error) {
    console.error("خطای ارتباط شبکه:", error);
    return [];
  }
}

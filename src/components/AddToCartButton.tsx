"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { useToastStore } from "@/lib/toast-store";

export default function AddToCartButton({ product }: { product: any }) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useToastStore((state) => state.showToast);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: Number(product.price) || 0,
      image: product.images?.[0]?.src || null,
    });

    setAdded(true);
    showToast({
      title: "به سبد خرید اضافه شد",
      message: `${product.name} با موفقیت در سبد ثبت گردید.`,
      type: "success",
    });

    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      onClick={handleAdd}
      type="button"
      className={`text-xs font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
        added
          ? "bg-emerald-600 text-white"
          : "bg-slate-900 hover:bg-blue-600 text-white"
      }`}
    >
      {added ? (
        <>
          <Check className="w-4 h-4" />
          <span>اضافه شد</span>
        </>
      ) : (
        <>
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>خرید سریع</span>
        </>
      )}
    </button>
  );
}

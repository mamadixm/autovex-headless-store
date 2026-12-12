"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useToastStore } from "@/lib/toast-store";

export default function WishlistButton({ productId, productName }: { productId: number; productName: string }) {
  const [mounted, setMounted] = useState(false);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isFavorite = mounted && isInWishlist(productId);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(productId);
    showToast({
      title: isFavorite ? "از لیست علاقه‌مندی حذف شد" : "به لیست علاقه‌مندی اضافه شد",
      message: productName,
      type: isFavorite ? "info" : "success",
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`absolute top-3 left-3 w-8 h-8 rounded-full shadow-sm flex items-center justify-center transition-all cursor-pointer ${
        isFavorite ? "bg-rose-50 text-rose-500 scale-105" : "bg-white/90 text-slate-400 hover:text-rose-500"
      }`}
    >
      <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-500" : ""}`} />
    </button>
  );
}

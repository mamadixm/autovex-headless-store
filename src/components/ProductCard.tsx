import Image from "next/image";
import { Product } from "@/lib/woocommerce";

export default function ProductCard({ product }: { product: Product }) {
  const imageUrl = product.images?.[0]?.src || null;
  const formattedPrice = product.price
    ? Number(product.price).toLocaleString("fa-IR") + " تومان"
    : "تماس بگیرید";

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
      {/* عکس محصول */}
      <div className="relative aspect-square w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
            بدون تصویر
          </div>
        )}

        {product.on_sale && (
          <span className="absolute top-3 right-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            حراج
          </span>
        )}
      </div>

      {/* مشخصات و قیمت */}
      <div className="flex flex-1 flex-col justify-between p-4 text-right">
        <div>
          <h3 className="line-clamp-2 text-sm font-bold text-neutral-900 dark:text-neutral-100 leading-6">
            {product.name}
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 dark:border-neutral-800">
          <div className="flex flex-col">
            <span className="text-xs text-neutral-400">قیمت:</span>
            <span className="text-base font-extrabold text-blue-600 dark:text-blue-400">
              {formattedPrice}
            </span>
          </div>

          <button
            type="button"
            className="rounded-xl bg-neutral-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-600 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-blue-500 dark:hover:text-white"
          >
            خرید سریع
          </button>
        </div>
      </div>
    </div>
  );
}

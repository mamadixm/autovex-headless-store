import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistStore {
  items: number[];
  toggleWishlist: (id: number) => void;
  isInWishlist: (id: number) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggleWishlist: (id) => {
        const current = get().items;
        if (current.includes(id)) {
          set({ items: current.filter((item) => item !== id) });
        } else {
          set({ items: [...current, id] });
        }
      },
      isInWishlist: (id) => get().items.includes(id),
    }),
    {
      name: "autovex-wishlist",
    }
  )
);

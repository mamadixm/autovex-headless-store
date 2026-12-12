import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AddressInfo {
  name: string;
  phone: string;
  city: string;
  address: string;
  postalCode: string;
  notes?: string;
}

export interface UserProfile {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  username: string;
  phone?: string;
  savedAddress?: AddressInfo;
}

interface AuthStore {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  setSavedAddress: (address: AddressInfo) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      setSavedAddress: (address) => {
        const u = get().user;
        if (u) {
          set({ user: { ...u, savedAddress: address } });
        }
      },
      logout: () => set({ user: null }),
      isAuthenticated: () => get().user !== null,
    }),
    {
      name: "autovex-auth",
    }
  )
);

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SelectedVehicle {
  brand: string;      // مثلا ایران‌خودرو، سایپا
  model: string;      // مثلا پژو ۲۰۶، دنا، پراید
  trim?: string;      // مثلا تیپ ۵، TU5
}

interface GarageStore {
  vehicle: SelectedVehicle | null;
  setVehicle: (vehicle: SelectedVehicle | null) => void;
  clearVehicle: () => void;
}

export const useGarageStore = create<GarageStore>()(
  persist(
    (set) => ({
      vehicle: null,
      setVehicle: (vehicle) => set({ vehicle }),
      clearVehicle: () => set({ vehicle: null }),
    }),
    {
      name: "autovex-garage",
    }
  )
);

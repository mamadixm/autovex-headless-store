"use client";

import { useState, useEffect } from "react";
import { Car, Check, X, ChevronDown } from "lucide-react";
import { useGarageStore } from "@/lib/garage-store";
import { useToastStore } from "@/lib/toast-store";

const VEHICLE_DATA: Record<string, string[]> = {
  "ایران‌خودرو": ["پژو ۲۰۶", "پژو ۲۰۷", "پژو پارس", "دنا پلاس", "تارا", "سمند"],
  "سایپا": ["پراید", "تیبا", "کوییک", "ساینا", "شاهین"],
  "هیوندای / کیا": ["سانتافه", "سوناتا", "سراتو", "اسپورتیج", "اپتیما"],
  "رنو": ["تندر ۹۰ (L90)", "ساندرو", "مگان"],
};

export default function VehicleSelector() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("ایران‌خودرو");
  const { vehicle, setVehicle, clearVehicle } = useGarageStore();
  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleSelectModel = (model: string) => {
    setVehicle({ brand: selectedBrand, model });
    setIsOpen(false);
    showToast({
      title: "خودرو انتخاب شد",
      message: `فیلتر قطعات مناسب برای ${model} فعال گردید.`,
      type: "success",
    });
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearVehicle();
    showToast({
      title: "فیلتر خودرو برداشته شد",
      message: "تمامی قطعات نمایش داده می‌شوند.",
      type: "info",
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`h-11 px-4 rounded-2xl border text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
          vehicle
            ? "bg-blue-50 border-blue-200 text-blue-700"
            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
        }`}
      >
        <Car className={`w-4 h-4 ${vehicle ? "text-blue-600" : "text-slate-400"}`} />
        <span>{vehicle ? vehicle.model : "انتخاب خودرو / گاراژ من"}</span>
        {vehicle ? (
          <span
            onClick={handleClear}
            className="p-0.5 rounded-full hover:bg-blue-100 text-blue-600 cursor-pointer"
            title="حذف فیلتر"
          >
            <X className="w-3.5 h-3.5" />
          </span>
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        )}
      </button>

      {isOpen && (
        <div className="absolute top-13 right-0 w-80 sm:w-96 bg-white border border-slate-200 shadow-2xl rounded-3xl p-5 z-50 animate-in fade-in zoom-in-95">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              <Car className="w-4 h-4 text-blue-600" />
              خودروی خود را مشخص کنید
            </span>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* تب برندها */}
          <div className="grid grid-cols-2 gap-1.5 mb-4 bg-slate-100 p-1 rounded-2xl">
            {Object.keys(VEHICLE_DATA).map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className={`py-2 px-3 rounded-xl text-[11px] font-bold transition-all ${
                  selectedBrand === brand ? "bg-white text-blue-600 shadow-sm" : "text-slate-600"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          {/* لیست مدل‌ها */}
          <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
            {VEHICLE_DATA[selectedBrand].map((model) => {
              const isSelected = vehicle?.model === model;
              return (
                <button
                  key={model}
                  onClick={() => handleSelectModel(model)}
                  className={`p-2.5 rounded-xl text-xs font-bold text-right transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700"
                  }`}
                >
                  <span>{model}</span>
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

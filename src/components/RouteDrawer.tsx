"use client";

import { useEffect } from "react";
import type { WonosoboItem } from "@/data/wonosobo";

interface RouteDrawerProps {
  isOpen: boolean;
  items: WonosoboItem[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function RouteDrawer({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onClearAll,
}: RouteDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCost = items.reduce((sum, item) => sum + item.priceValue, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rute Jelajah Wonosobo"
      className="fixed inset-0 z-50 flex justify-end bg-[#051f20]/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#d5e6d9] pb-4">
          <div>
            <h2 className="text-xl font-medium tracking-[-0.015em] text-[#051f20]">
              Rute Jelajah Anda
            </h2>
            <p className="text-xs text-[#3f5a53]">
              {items.length} destinasi/kurasi dipilih
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel rute"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#eaf6ed] text-sm font-medium text-[#163832] transition-colors hover:bg-[#daf1de]"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {items.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-[#d5e6d9] bg-[#eaf6ed]/50 p-6 text-center">
              <p className="text-sm font-medium text-[#163832]">
                Belum ada destinasi dipilih
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#3f5a53]">
                Klik tombol <strong>+ Jelajah</strong> pada kartu Wisata,
                Kuliner, atau Kesenian untuk menyusun rencana perjalanan Anda.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#d5e6d9] bg-white p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#163832] text-xs font-medium text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#051f20]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#3f5a53]">
                      {item.badge} • {item.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Hapus ${item.title}`}
                  className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-[#3f5a53] transition-colors hover:bg-[#eaf6ed] hover:text-[#163832]"
                >
                  Hapus
                </button>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 border-t border-[#d5e6d9] pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#3f5a53]">Estimasi Tiket &amp; Kuliner</span>
            <span className="font-medium text-[#051f20]">
              Rp {totalCost.toLocaleString("id-ID")}
            </span>
          </div>

          {items.length > 0 && (
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={onClearAll}
                className="cursor-pointer rounded-full border border-[#d5e6d9] px-4 py-2.5 text-sm font-medium text-[#3f5a53] transition-colors hover:bg-[#eaf6ed]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 cursor-pointer rounded-full bg-[#163832] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#235347]"
              >
                Selesai Susun Rute
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

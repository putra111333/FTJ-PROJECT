"use client";

import { useEffect } from "react";
import type { WonosoboItem } from "@/data/wonosobo";

interface DetailModalProps {
  item: WonosoboItem | null;
  isSelected: boolean;
  onClose: () => void;
  onToggleSelect: (id: string) => void;
}

export function DetailModal({
  item,
  isSelected,
  onClose,
  onToggleSelect,
}: DetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#051f20]/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-[24px] bg-white shadow-[0_24px_64px_rgba(5,31,32,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative h-36 p-5"
          style={{
            background:
              "linear-gradient(180deg, #b8c6bd 0%, #dce5df 50%, #a6b7ad 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#163832] px-2.5 py-1 text-xs font-medium text-white">
                #{item.rank}
              </span>
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-[#163832]">
                {item.badge}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-sm font-medium text-[#051f20] transition-colors hover:bg-white"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6">
          <h3
            id="detail-modal-title"
            className="text-2xl font-medium tracking-[-0.015em] text-[#051f20]"
          >
            {item.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#235347]">
            {item.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#3f5a53]">
            {item.description}
          </p>

          <div className="mt-4 space-y-2 rounded-2xl bg-[#eaf6ed] p-4 text-xs text-[#163832]">
            <div>
              <span className="font-medium">Lokasi:</span> {item.location}
            </div>
            <div>
              <span className="font-medium">Jam / Jadwal:</span> {item.hours}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {item.highlights.map((hl) => (
              <span
                key={hl}
                className="rounded-full border border-[#d5e6d9] bg-white px-3 py-1 text-xs font-medium text-[#3f5a53]"
              >
                {hl}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#d5e6d9] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-[#3f5a53] transition-colors hover:bg-[#eaf6ed]"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => onToggleSelect(item.id)}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                isSelected
                  ? "bg-[#daf1de] text-[#163832] hover:bg-[#c8ead0]"
                  : "bg-[#163832] text-white hover:bg-[#235347]"
              }`}
            >
              {isSelected ? "✓ Masuk Rute Jelajah" : "+ Tambah ke Rute Jelajah"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

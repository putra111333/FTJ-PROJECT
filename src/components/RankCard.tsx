"use client";

import type { WonosoboItem } from "@/data/wonosobo";

interface RankCardProps {
  item: WonosoboItem;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onOpenDetail: (item: WonosoboItem) => void;
}

export function RankCard({
  item,
  isSelected,
  onToggleSelect,
  onOpenDetail,
}: RankCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[24px] border border-[#d5e6d9]/80 bg-white shadow-[0_12px_32px_rgba(5,31,32,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(5,31,32,0.12)]">
      {/* Top Visual Placeholder matching Figma */}
      <div
        className="relative h-[196px] w-full overflow-hidden p-4"
        style={{
          background:
            "linear-gradient(180deg, #b8c6bd 0%, #dce5df 48%, #a6b7ad 100%)",
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#163832] px-2.5 py-1 text-xs font-medium tracking-[0.01em] text-white">
            #{item.rank}
          </span>
          <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-medium tracking-[0.01em] text-[#163832] shadow-xs">
            {item.badge}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#051f20]">
            {item.title}
          </h3>
          <p className="mt-1 text-sm font-normal leading-[1.5] text-[#3f5a53]">
            {item.subtitle}
          </p>
        </div>

        <div className="mt-4">
          <hr className="border-t border-[#d5e6d9]" />
          <div className="mt-3.5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onOpenDetail(item)}
              className="inline-flex cursor-pointer items-center gap-1 text-sm font-medium tracking-[0.005em] text-[#235347] underline decoration-[#235347]/40 underline-offset-4 transition-colors hover:text-[#163832] hover:decoration-[#163832]"
            >
              <span>Detail</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSelect(item.id)}
              aria-pressed={isSelected}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium tracking-[0.005em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163832] ${
                isSelected
                  ? "bg-[#daf1de] text-[#163832] hover:bg-[#c8ead0]"
                  : "bg-[#163832] text-white hover:bg-[#235347]"
              }`}
            >
              {isSelected ? "✓ Terpilih" : "+ Jelajah"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

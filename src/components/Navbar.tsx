"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { WONOSOBO_ITEMS, type WonosoboItem } from "@/data/wonosobo";

interface NavbarProps {
  selectedCount: number;
  onSelectSearchItem: (item: WonosoboItem) => void;
  activePage?: "home" | "explore" | "detail" | "plan" | "credits";
}

export function Navbar({
  selectedCount,
  onSelectSearchItem,
  activePage = "home",
}: NavbarProps) {
  const [query, setQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return WONOSOBO_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#d5e6d9]/70 backdrop-blur-md ${
        activePage === "explore" ||
        activePage === "detail" ||
        activePage === "plan" ||
        activePage === "credits"
          ? "bg-[#f3f8f4]/90"
          : "bg-[#fbf5f0]/80"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 text-[#051f20] transition-opacity hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#163832] text-white">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
          </span>
          <span className="text-[16px] font-medium tracking-[-0.01em]">
            Jelajah Wonosobo
          </span>
        </Link>

        {/* Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-7 md:flex"
        >
          <Link
            href="/"
            aria-current={activePage === "home" ? "page" : undefined}
            className={`py-1.5 text-sm transition-colors ${
              activePage === "home"
                ? "border-b-2 border-[#163832] font-medium text-[#051f20]"
                : "font-normal text-[#3f5a53] hover:text-[#051f20]"
            }`}
          >
            Beranda
          </Link>

          <Link
            href="/eksplorasi"
            aria-current={
              activePage === "explore" || activePage === "detail"
                ? "page"
                : undefined
            }
            className={`py-1.5 text-sm transition-colors ${
              activePage === "explore" || activePage === "detail"
                ? "border-b-2 border-[#163832] font-medium text-[#051f20]"
                : "font-normal text-[#3f5a53] hover:text-[#051f20]"
            }`}
          >
            Eksplorasi
          </Link>

          <Link
            href="/jelajah"
            aria-current={activePage === "plan" ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 py-1.5 text-sm transition-colors ${
              activePage === "plan"
                ? "border-b-2 border-[#163832] font-medium text-[#051f20]"
                : "font-normal text-[#3f5a53] hover:text-[#051f20]"
            }`}
          >
            <span>Jelajah</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#163832] px-1.5 text-[11px] font-medium text-white">
              {selectedCount}
            </span>
          </Link>

          <Link
            href="/referensi"
            aria-current={activePage === "credits" ? "page" : undefined}
            className={`py-1.5 text-sm transition-colors ${
              activePage === "credits"
                ? "border-b-2 border-[#163832] font-medium text-[#051f20]"
                : "font-normal text-[#3f5a53] hover:text-[#051f20]"
            }`}
          >
            Referensi &amp; Kredit
          </Link>
        </nav>

        {/* Search Bar */}
        <div className="relative w-full max-w-[260px] sm:max-w-[280px]">
          <div className="flex items-center gap-2 rounded-full border border-[#d5e6d9] bg-white px-3.5 py-2 transition-colors focus-within:border-[#235347]">
            <svg
              className="h-4 w-4 shrink-0 text-[#3f5a53]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 150)}
              placeholder="Cari wisata, kuliner, kesenian..."
              aria-label="Cari wisata, kuliner, kesenian"
              className="w-full bg-transparent text-xs text-[#051f20] placeholder:text-[#3f5a53]/75 focus:outline-none sm:text-sm"
            />
          </div>

          {isSearchFocused && query.trim().length > 0 && (
            <div className="absolute right-0 left-0 mt-2 overflow-hidden rounded-2xl border border-[#d5e6d9] bg-white shadow-[0_16px_40px_rgba(5,31,32,0.12)]">
              {results.length === 0 ? (
                <p className="px-4 py-3 text-xs text-[#3f5a53]">
                  Tidak ada hasil untuk &ldquo;{query}&rdquo;
                </p>
              ) : (
                <ul className="divide-y divide-[#d5e6d9]/60">
                  {results.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseDown={() => {
                          onSelectSearchItem(item);
                          setQuery("");
                        }}
                        className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-[#eaf6ed]"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#051f20]">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#3f5a53]">
                            {item.badge} • {item.subtitle}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#235347]">
                          →
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

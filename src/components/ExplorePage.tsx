"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  type CategorySection,
  type WonosoboItem,
} from "@/data/wonosobo";
import { EXPLORATION_ITEMS } from "@/data/exploration";
import { Navbar } from "./Navbar";
import { RankCard } from "./RankCard";
import { RouteDrawer } from "./RouteDrawer";
import { useRoutePlan } from "@/hooks/useRoutePlan";

type CategoryFilter = CategorySection | "semua";
type SortOrder = "rank" | "price-low" | "price-high" | "name";

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "wisata", label: "Wisata" },
  { value: "kuliner", label: "Kuliner" },
  { value: "kesenian", label: "Kesenian" },
];

const SUBCATEGORIES = [
  ...new Set(EXPLORATION_ITEMS.map((item) => item.badge)),
];

const SORT_LABELS: Record<SortOrder, string> = {
  rank: "Urutkan hasil",
  "price-low": "Harga terendah",
  "price-high": "Harga tertinggi",
  name: "Nama A–Z",
};

function isSortOrder(value: string): value is SortOrder {
  return Object.prototype.hasOwnProperty.call(SORT_LABELS, value);
}

export function ExplorePage() {
  const router = useRouter();
  const [category, setCategory] = useState<CategoryFilter>("semua");
  const [subcategory, setSubcategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("rank");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const {
    selectedIds,
    selectedItems,
    isSelected,
    toggleItem,
    removeItem,
    clearAll,
  } = useRoutePlan();

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id");
    const items = EXPLORATION_ITEMS.filter((item) => {
      const matchesCategory = category === "semua" || item.section === category;
      const matchesSubcategory =
        subcategory === null || item.badge === subcategory;
      const searchableText = [
        item.title,
        item.badge,
        item.location,
        item.description,
        ...item.highlights,
      ]
        .join(" ")
        .toLocaleLowerCase("id");
      return (
        matchesCategory &&
        matchesSubcategory &&
        searchableText.includes(normalizedQuery)
      );
    });

    return filteredItemsSort(items, sortOrder);
  }, [category, query, sortOrder, subcategory]);

  const openItem = (item: WonosoboItem) => {
    router.push(`/${item.section}/${encodeURIComponent(item.id)}`);
  };

  return (
    <div className="batik-page-background min-h-screen bg-[#f3f8f4]">
      <Navbar
        selectedCount={selectedIds.length}
        onSelectSearchItem={openItem}
        activePage="explore"
      />

      <main className="mx-auto max-w-[1200px] px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <section aria-labelledby="explore-heading">
          <div className="flex flex-col gap-5">
            <h1
              id="explore-heading"
              className="text-[28px] font-medium leading-tight tracking-[-0.02em] text-[#051f20] sm:text-[32px]"
            >
              Eksplorasi Daerah
            </h1>

            <label className="flex w-full items-center gap-3 rounded-xl border border-[#d5e6d9] bg-white px-4 py-3.5 shadow-[0_2px_8px_rgba(5,31,32,0.03)] transition-colors focus-within:border-[#235347]">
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
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari nama tempat, makanan, atau kesenian"
                aria-label="Cari nama tempat, makanan, atau kesenian"
                className="w-full bg-transparent text-sm text-[#051f20] placeholder:text-[#6d827a] focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-5 flex flex-col gap-4 border-b border-[#d5e6d9] pb-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((item) => {
                  const isActive = category === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setCategory(item.value);
                        setSubcategory(null);
                      }}
                      className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163832] ${
                        isActive
                          ? "bg-[#163832] text-white"
                          : "border border-[#d5e6d9] bg-white text-[#3f5a53] hover:bg-[#eaf6ed]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2">
                {SUBCATEGORIES.map((item) => {
                  const isActive = subcategory === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setSubcategory(isActive ? null : item)
                      }
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163832] ${
                        isActive
                          ? "bg-[#daf1de] text-[#163832]"
                          : "border border-[#d5e6d9] bg-white/70 text-[#3f5a53] hover:bg-white"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
              <p
                className="text-sm text-[#3f5a53]"
                aria-live="polite"
                aria-atomic="true"
              >
                {filteredItems.length} hasil ditemukan
              </p>
              <label className="relative">
                <span className="sr-only">Urutkan hasil</span>
                <select
                  aria-label="Urutkan hasil"
                  value={sortOrder}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    if (isSortOrder(value)) setSortOrder(value);
                  }}
                  className="cursor-pointer appearance-none rounded-lg border border-[#d5e6d9] bg-white py-2.5 pr-9 pl-3 text-sm text-[#163832] outline-none transition-colors hover:border-[#235347] focus:border-[#235347]"
                >
                  {Object.entries(SORT_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#3f5a53]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </label>
            </div>
          </div>

          {filteredItems.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <RankCard
                  key={item.id}
                  item={item}
                  isSelected={isSelected(item.id)}
                  onToggleSelect={toggleItem}
                  onOpenDetail={openItem}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-[20px] border border-dashed border-[#d5e6d9] bg-white/80 px-6 py-14 text-center">
              <h2 className="text-lg font-medium text-[#051f20]">
                Belum ada hasil yang cocok
              </h2>
              <p className="mt-2 text-sm text-[#3f5a53]">
                Coba kata kunci lain atau ubah filter yang dipilih.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("semua");
                  setSubcategory(null);
                  setQuery("");
                }}
                className="mt-4 cursor-pointer rounded-full bg-[#eaf6ed] px-4 py-2 text-sm font-medium text-[#163832] transition-colors hover:bg-[#daf1de]"
              >
                Hapus filter
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="w-full rounded-t-[24px] bg-[#163832] text-white">
        <div className="mx-auto flex w-[calc(100%-2rem)] max-w-[1120px] flex-col gap-5 py-5 sm:w-4/5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-medium">Jelajah Wonosobo</p>
            <p className="mt-1 text-xs text-white/70">
              Temukan wisata, kuliner, dan budaya khas Wonosobo.
            </p>
          </div>
          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/80"
          >
            <a className="transition-colors hover:text-white" href="/">
              Beranda
            </a>
            <a
              className="transition-colors hover:text-white"
              href="/eksplorasi"
            >
              Eksplorasi
            </a>
            <Link
              href="/referensi"
              className="transition-colors hover:text-white"
            >
              Halaman Referensi &amp; Kredit Aset
            </Link>
          </nav>
          <p className="text-xs text-white/60">
            © Jelajah Wonosobo
          </p>
        </div>
      </footer>

      {selectedIds.length > 0 && (
        <div className="fixed right-6 bottom-6 z-40">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#163832] px-5 py-3 text-sm font-medium text-white shadow-[0_12px_32px_rgba(5,31,32,0.25)] transition-transform hover:scale-[1.02] hover:bg-[#235347]"
          >
            <span>Rute Jelajah</span>
            <span className="rounded-full bg-[#daf1de] px-2 py-0.5 text-xs font-medium text-[#163832]">
              {selectedIds.length}
            </span>
          </button>
        </div>
      )}

      <RouteDrawer
        isOpen={isDrawerOpen}
        items={selectedItems}
        onClose={() => setIsDrawerOpen(false)}
        onRemoveItem={removeItem}
        onClearAll={clearAll}
      />

    </div>
  );
}

function filteredItemsSort(
  items: WonosoboItem[],
  order: SortOrder
): WonosoboItem[] {
  return [...items].sort((a, b) => {
    if (order === "price-low") return a.priceValue - b.priceValue;
    if (order === "price-high") return b.priceValue - a.priceValue;
    if (order === "name") return a.title.localeCompare(b.title, "id");
    return a.rank - b.rank;
  });
}

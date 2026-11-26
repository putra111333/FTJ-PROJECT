"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  SECTION_META,
  WONOSOBO_ITEMS,
  type CategorySection,
  type WonosoboItem,
} from "@/data/wonosobo";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { RankCard } from "./RankCard";
import { RouteDrawer } from "./RouteDrawer";
import { useRoutePlan } from "@/hooks/useRoutePlan";

const SECTIONS: CategorySection[] = ["wisata", "kuliner", "kesenian"];

export function WonosoboHome() {
  const router = useRouter();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const {
    selectedIds,
    selectedItems,
    isSelected,
    toggleItem,
    removeItem,
    clearAll,
  } = useRoutePlan();

  const openItem = (item: WonosoboItem) => {
    router.push(`/${item.section}/${encodeURIComponent(item.id)}`);
  };

  const scrollToExplore = () => {
    const el = document.getElementById("wisata");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="batik-page-background relative isolate min-h-screen bg-[#fbf5f0]">
      <div className="relative z-10">
        <Navbar
          selectedCount={selectedIds.length}
          onSelectSearchItem={openItem}
        />

        <main className="mx-auto max-w-[1440px] px-4 pb-14 sm:px-6 lg:px-8">
          <HeroSection
            onOpenRoutePlanner={() => router.push("/jelajah")}
            onExploreClick={scrollToExplore}
            selectedCount={selectedIds.length}
          />

          {SECTIONS.map((sectionKey) => {
            const meta = SECTION_META[sectionKey];
            const items = WONOSOBO_ITEMS.filter(
              (item) => item.section === sectionKey
            );

            return (
              <section
                key={sectionKey}
                id={meta.anchor}
                aria-labelledby={`heading-${sectionKey}`}
                className="mt-12 scroll-mt-24"
              >
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h2
                    id={`heading-${sectionKey}`}
                    className="text-[26px] font-medium leading-[1.1875] tracking-[-0.015em] text-[#051f20] sm:text-[32px]"
                  >
                    {meta.title}
                  </h2>

                  <button
                    type="button"
                    onClick={() => openItem(items[0])}
                    className="inline-flex cursor-pointer items-center gap-1 py-2 text-sm font-medium tracking-[0.005em] text-[#235347] transition-colors hover:text-[#163832]"
                  >
                    <span>Selengkapnya</span>
                    <span aria-hidden="true">&gt;</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {items.map((item) => (
                    <RankCard
                      key={item.id}
                      item={item}
                      isSelected={isSelected(item.id)}
                      onToggleSelect={toggleItem}
                      onOpenDetail={openItem}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          {/* Floating Route Indicator when user selects at least 1 item */}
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
        </main>

        <footer className="w-full rounded-t-[24px] bg-[#163832] text-white">
          <div className="mx-auto flex w-[calc(100%-2rem)] max-w-[1120px] flex-col gap-5 py-5 sm:w-4/5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[420px] text-xs leading-5 text-white/70">
              Jelajah Wonosobo — Portal informasi wisata alam, kuliner khas, dan
              kesenian daerah Kabupaten Wonosobo.
            </p>
            <nav
              aria-label="Navigasi footer"
              className="flex flex-wrap gap-5 text-xs text-white/80"
            >
              <Link className="hover:text-white" href="/">
                Beranda
              </Link>
              <Link className="hover:text-white" href="/eksplorasi">
                Eksplorasi
              </Link>
              <Link className="hover:text-white" href="/jelajah">
                Jelajah
              </Link>
              <Link className="hover:text-white" href="/referensi">
                Halaman Referensi &amp; Kredit Aset
              </Link>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { WonosoboItem } from "@/data/wonosobo";
import { Navbar } from "./Navbar";
import { RouteDrawer } from "./RouteDrawer";
import { useRoutePlan } from "@/hooks/useRoutePlan";

interface CatalogDetailPageProps {
  item: WonosoboItem;
}

export function CatalogDetailPage({ item }: CatalogDetailPageProps) {
  const router = useRouter();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const {
    selectedIds,
    selectedItems,
    isSelected: isItemSelected,
    toggleItem,
    removeItem,
    clearAll,
  } = useRoutePlan();

  const openSearchItem = (searchItem: WonosoboItem) => {
    router.push(
      `/${searchItem.section}/${encodeURIComponent(searchItem.id)}`
    );
  };

  const isSelected = isItemSelected(item.id);
  const isPopular = item.rank === 1;
  const isFood = item.section === "kuliner";
  const isArt = item.section === "kesenian";
  const infoTitle = isFood
    ? "Informasi Kuliner"
    : isArt
      ? "Informasi Event"
      : "Informasi Praktis";
  const priceLabel = isFood
    ? "Harga Rata-rata"
    : isArt
      ? "Tiket Masuk"
      : "Harga Tiket";
  const priceValue = isFood
    ? `${item.subtitle.replace(/^Rata-rata:\s*/, "")} / porsi`
    : isArt
      ? "Gratis (Terbuka untuk Umum)"
      : `${item.subtitle.replace(/^Tiket:\s*/, "")} / orang`;
  const hoursLabel = isArt ? "Jadwal Pentas" : "Jam Buka";
  const locationLabel = isFood
    ? "Lokasi Terdekat"
    : isArt
      ? "Lokasi Pentas"
      : "Alamat Lengkap";
  const descriptionHeading = isFood
    ? "Deskripsi Kuliner"
    : isArt
      ? "Cerita Singkat Kesenian"
      : "Informasi Wisata";
  const popularLabel = isFood
    ? "Kuliner Populer"
    : isArt
      ? "Kesenian Populer"
      : "Wisata Populer";
  const sectionLabel = isFood ? "Kuliner" : isArt ? "Kesenian" : "Wisata";
  const photoCredit = isFood
    ? "Sumber foto: Dokumentasi Kuliner Nusantara · CC BY 4.0"
    : isArt
      ? "Sumber foto: Arsip Sanggar Seni Wonosobo / CC BY-SA 4.0"
      : "Sumber foto: Wikimedia Commons / Arif Dieng · CC BY-SA 4.0";
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`;
  const videoSearchHref = `https://www.tiktok.com/search?q=${encodeURIComponent(item.title)}`;
  const calendarHref = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(item.title)}&details=${encodeURIComponent(item.description)}&location=${encodeURIComponent(item.location)}`;

  return (
    <div className="batik-page-background min-h-screen bg-[#f3f8f4]">
      <Navbar
        selectedCount={selectedIds.length}
        onSelectSearchItem={openSearchItem}
        activePage="detail"
      />

      <main className="mx-auto max-w-[1200px] px-4 pb-14 pt-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#53665f]"
        >
          <Link
            className="transition-colors hover:text-[#163832]"
            href="/eksplorasi"
          >
            ← Kembali ke Eksplorasi
          </Link>
          <span aria-hidden="true">/</span>
          <span>{item.badge}</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[#163832]">
            {item.title}
          </span>
        </nav>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
          <div className="min-w-0">
            <div
              role="img"
              aria-label={`Area foto ${item.title}`}
              className="h-[280px] rounded-[18px] bg-[#e8f4ec] sm:h-[360px] lg:h-[420px]"
            />
            <p className="mt-2 text-[10px] leading-4 text-[#61746c]">
              {photoCredit}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#163832] px-2.5 py-1 text-[10px] font-medium text-white">
                #{item.rank} {isPopular ? popularLabel : sectionLabel}
              </span>
              <span className="rounded-full bg-[#daf1de] px-2.5 py-1 text-[10px] font-medium text-[#163832]">
                {item.badge}
              </span>
            </div>

            <h1 className="mt-2 text-[32px] font-medium leading-tight tracking-[-0.025em] text-[#051f20] sm:text-[38px]">
              {item.title}
            </h1>

            <section
              aria-labelledby="catalog-description-heading"
              className="mt-4 border-t border-[#d5e6d9] pt-4"
            >
              <h2
                id="catalog-description-heading"
                className="text-[20px] font-medium tracking-[-0.015em] text-[#051f20]"
              >
                {descriptionHeading}
              </h2>
              <p className="mt-2 whitespace-pre-line text-[13px] leading-[1.65] text-[#3f5a53]">
                {item.description}
              </p>
            </section>
          </div>

          <aside className="rounded-[20px] border border-[#e1ebe4] bg-white p-5 shadow-[0_12px_28px_rgba(5,31,32,0.08)]">
            <h2 className="text-[16px] font-medium text-[#163832]">
              {infoTitle}
            </h2>

            <dl className="mt-3 space-y-3">
              <div className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf6ed] text-[#235347]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 5.5h16v13H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" />
                    <path d="M2 8h18M16 12h1" />
                  </svg>
                </span>
                <div>
                  <dt className="text-[10px] leading-4 text-[#61746c]">
                    {priceLabel}
                  </dt>
                  <dd className="text-xs font-medium text-[#163832]">
                    {priceValue}
                  </dd>
                </div>
              </div>
              <div className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf6ed] text-xs text-[#235347]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div>
                  <dt className="text-[10px] leading-4 text-[#61746c]">
                    {hoursLabel}
                  </dt>
                  <dd className="text-xs font-medium text-[#163832]">
                    {item.hours}
                  </dd>
                </div>
              </div>
              <div className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf6ed] text-xs text-[#235347]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div>
                  <dt className="text-[10px] leading-4 text-[#61746c]">
                    {locationLabel}
                  </dt>
                  <dd className="text-xs leading-[1.5] text-[#163832]">
                    {item.location}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-4 grid gap-2">
              {!isArt && (
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-9 items-center justify-center gap-1.5 rounded-full bg-[#163832] px-3 py-2 text-[11px] font-medium text-white transition-colors hover:bg-[#235347]"
                >
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  {isFood ? "Temukan di Resto Terdekat" : "Buka di Google Maps"}
                </a>
              )}
              <a
                href={videoSearchHref}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-9 items-center justify-center gap-1.5 rounded-full bg-[#eaf6ed] px-3 py-2 text-[11px] font-medium text-[#163832] transition-colors hover:bg-[#daf1de]"
              >
                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="m10 8 6 4-6 4V8Z" />
                </svg>
                Lihat Video di TikTok / Reels
              </a>
              {isArt && (
                <a
                  href={calendarHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-9 items-center justify-center gap-1.5 rounded-full bg-[#eaf6ed] px-3 py-2 text-[11px] font-medium text-[#163832] transition-colors hover:bg-[#daf1de]"
                >
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>
                  Ingatkan Saya di Kalender
                </a>
              )}
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-pressed={isSelected}
                className={`flex min-h-9 cursor-pointer items-center justify-center rounded-full px-3 py-2 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163832] ${
                  isSelected
                    ? "bg-[#c8ead0] text-[#163832]"
                    : "bg-[#daf1de] text-[#163832] hover:bg-[#c8ead0]"
                }`}
              >
                {isSelected ? "✓ Ditambahkan ke Jelajah" : "+ Tambah ke Jelajah"}
              </button>
            </div>
          </aside>
        </div>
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
            <Link href="/jelajah" className="hover:text-white">
              Jelajah
            </Link>
            <Link href="/referensi" className="hover:text-white">
              Halaman Referensi &amp; Kredit Aset
            </Link>
          </nav>
        </div>
      </footer>

      {selectedIds.length > 0 && (
        <div className="fixed right-6 bottom-6 z-40">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#163832] px-5 py-3 text-sm font-medium text-white shadow-[0_12px_32px_rgba(5,31,32,0.25)] transition-colors hover:bg-[#235347]"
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

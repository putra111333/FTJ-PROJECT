"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { WonosoboItem } from "@/data/wonosobo";
import { Navbar } from "./Navbar";
import {
  ROUTE_PLAN_ITEMS,
  type RouteDay,
  useRoutePlan,
} from "@/hooks/useRoutePlan";

const DAYS: RouteDay[] = [1, 2, 3];
const ITEMS_BY_ID = new Map(ROUTE_PLAN_ITEMS.map((item) => [item.id, item]));

function formatCurrency(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

function parseRouteDay(value: string): RouteDay {
  const day = Number(value);
  if (day === 1 || day === 2 || day === 3) return day;
  throw new Error(`Unknown route day: ${value}`);
}

function getItemSummary(item: WonosoboItem) {
  if (item.section === "wisata") {
    return `Tiket: ${formatCurrency(item.priceValue)} · ${item.location}`;
  }
  if (item.section === "kuliner") {
    return `Rata-rata: ${formatCurrency(item.priceValue)} · ${item.location}`;
  }
  return `Pentas Gratis · ${item.location}`;
}

function getSectionLabel(item: WonosoboItem) {
  if (item.section === "wisata") return "Wisata";
  if (item.section === "kuliner") return "Kuliner";
  return "Kesenian";
}

export function RoutePlanPage() {
  const router = useRouter();
  const {
    entries,
    isLoaded,
    selectedIds,
    selectedItems,
    addItem,
    removeItem,
    setItemDay,
    setItemCompleted,
    reorderDay,
  } = useRoutePlan();
  const [activeDay, setActiveDay] = useState<RouteDay>(1);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!isAddDialogOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsAddDialogOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAddDialogOpen]);

  const dayEntries = useMemo(
    () => entries.filter((entry) => entry.day === activeDay),
    [activeDay, entries]
  );
  const availableItems = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("id");
    return ROUTE_PLAN_ITEMS.filter((item) =>
      [item.title, item.badge, item.location]
        .join(" ")
        .toLocaleLowerCase("id")
        .includes(normalizedSearch)
    );
  }, [search]);

  const totalBySection = useMemo(
    () => ({
      wisata: selectedItems.filter((item) => item.section === "wisata"),
      kuliner: selectedItems.filter((item) => item.section === "kuliner"),
      kesenian: selectedItems.filter((item) => item.section === "kesenian"),
    }),
    [selectedItems]
  );
  const totalCost = selectedItems.reduce(
    (total, item) => total + item.priceValue,
    0
  );

  const openItem = (item: WonosoboItem) => {
    router.push(`/${item.section}/${encodeURIComponent(item.id)}`);
  };

  const sharePlan = async () => {
    const planText = DAYS.map((day) => {
      const dayItems = entries.filter((entry) => entry.day === day);
      const lines = dayItems.map((entry) => {
        const item = ITEMS_BY_ID.get(entry.id);
        return item ? `- ${entry.time} ${item.title} (${item.location})` : "";
      });
      return [`Hari ${day}`, ...lines].join("\n");
    }).join("\n\n");

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Rencana Jelajah Wonosobo",
          text: planText,
        });
      } else {
        await navigator.clipboard.writeText(planText);
        setFeedback("Rencana berhasil disalin.");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      console.error("Unable to share the Wonosobo route plan.", error);
      setFeedback("Rencana tidak dapat dibagikan. Coba lagi.");
    }
  };

  return (
    <div className="batik-page-background min-h-screen bg-[#f3f8f4]">
      <Navbar
        selectedCount={selectedIds.length}
        onSelectSearchItem={openItem}
        activePage="plan"
      />

      <main
        aria-busy={!isLoaded}
        className="mx-auto min-h-[calc(100vh-160px)] max-w-[1200px] px-4 pb-14 pt-8 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-[28px] font-medium leading-tight tracking-[-0.02em] text-[#051f20] sm:text-[32px]">
            Rencana Jelajah Saya
          </h1>
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Hari perjalanan"
          >
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={activeDay === day}
                onClick={() => setActiveDay(day)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163832] ${
                  activeDay === day
                    ? "bg-[#163832] text-white"
                    : "border border-[#d5e6d9] bg-white text-[#3f5a53] hover:bg-[#eaf6ed]"
                }`}
              >
                Hari {day}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          <section aria-label="Jadwal perjalanan">
            {!isLoaded ? (
              <div
                aria-label="Memuat rencana perjalanan"
                className="mt-5 h-48 animate-pulse rounded-[20px] bg-white/70"
              />
            ) : (
              <div className="mt-5 space-y-3 border-l border-[#c8dacf] pl-6">
                {dayEntries.length === 0 ? (
                  <div className="rounded-[20px] border border-dashed border-[#d5e6d9] bg-white/80 p-6">
                    <p className="text-sm font-medium text-[#163832]">
                      Belum ada destinasi di Hari {activeDay}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#3f5a53]">
                      Tambahkan wisata, kuliner, atau kesenian untuk menyusun
                      jadwal perjalanan.
                    </p>
                  </div>
                ) : (
                  dayEntries.map((entry, index) => {
                    const item = ITEMS_BY_ID.get(entry.id);
                    if (!item) return null;

                    return (
                      <article
                        key={entry.id}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => {
                          event.preventDefault();
                          const draggedId =
                            event.dataTransfer.getData("text/plain");
                          if (draggedId) {
                            reorderDay(activeDay, draggedId, entry.id);
                          }
                        }}
                        className="group relative rounded-[18px] border border-[#d5e6d9] bg-white p-4 shadow-[0_6px_18px_rgba(5,31,32,0.04)]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[32px] top-5 h-3 w-3 rounded-full border-2 border-[#235347] bg-[#f3f8f4]"
                        />
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <time className="text-[10px] font-medium text-[#235347]">
                                {entry.time}
                              </time>
                              <span className="rounded-full bg-[#eaf6ed] px-2 py-0.5 text-[9px] font-medium text-[#235347]">
                                {getSectionLabel(item)}
                              </span>
                            </div>
                            <h2
                              className={`mt-1 text-sm font-medium text-[#051f20] ${
                                entry.completed ? "line-through opacity-60" : ""
                              }`}
                            >
                              {item.title}
                            </h2>
                            <p className="mt-1 line-clamp-1 text-[10px] leading-4 text-[#61746c]">
                              {getItemSummary(item)}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              draggable
                              aria-label={`Ubah urutan ${item.title}`}
                              onDragStart={(event) => {
                                event.dataTransfer.setData(
                                  "text/plain",
                                  entry.id
                                );
                                event.dataTransfer.effectAllowed = "move";
                              }}
                              onKeyDown={(event) => {
                                const target =
                                  event.key === "ArrowUp"
                                    ? dayEntries[index - 1]
                                    : event.key === "ArrowDown"
                                      ? dayEntries[index + 1]
                                      : undefined;
                                if (target) {
                                  event.preventDefault();
                                  reorderDay(activeDay, entry.id, target.id);
                                }
                              }}
                              className="flex h-8 w-8 cursor-grab items-center justify-center rounded-lg bg-[#eaf6ed] text-[#235347] active:cursor-grabbing"
                            >
                              <svg
                                aria-hidden="true"
                                className="h-4 w-4"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                              >
                                <circle cx="8" cy="5" r="1.5" />
                                <circle cx="16" cy="5" r="1.5" />
                                <circle cx="8" cy="12" r="1.5" />
                                <circle cx="16" cy="12" r="1.5" />
                                <circle cx="8" cy="19" r="1.5" />
                                <circle cx="16" cy="19" r="1.5" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              onClick={() => removeItem(entry.id)}
                              aria-label={`Hapus ${item.title} dari rencana`}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#eaf6ed] text-[#235347] transition-colors hover:bg-[#daf1de]"
                            >
                              <svg
                                aria-hidden="true"
                                className="h-4 w-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setItemCompleted(entry.id, !entry.completed)
                              }
                              aria-label={
                                entry.completed
                                  ? `Tandai ${item.title} belum selesai`
                                  : `Tandai ${item.title} selesai`
                              }
                              aria-pressed={entry.completed}
                              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                                entry.completed
                                  ? "border-[#235347] bg-[#163832] text-white"
                                  : "border-[#d5e6d9] bg-[#f8fbf8] text-[#235347] hover:bg-[#eaf6ed]"
                              }`}
                            >
                              {entry.completed ? (
                                <span aria-hidden="true">✓</span>
                              ) : null}
                            </button>
                          </div>
                        </div>

                      </article>
                    );
                  })
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsAddDialogOpen(true)}
              className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#b7cfc0] bg-white/70 px-4 py-3 text-xs font-medium text-[#235347] transition-colors hover:bg-[#eaf6ed]"
            >
              <span aria-hidden="true">+</span>
              Tambah Destinasi
            </button>
          </section>

          <aside className="rounded-[20px] border border-[#e1ebe4] bg-white p-5 shadow-[0_12px_28px_rgba(5,31,32,0.07)]">
            <h2 className="text-sm font-medium text-[#163832]">
              Estimasi Total Biaya
            </h2>
            <dl className="mt-4 space-y-3 border-b border-[#e6eee8] pb-4 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#61746c]">
                  Tiket Wisata ({totalBySection.wisata.length})
                </dt>
                <dd className="font-medium text-[#163832]">
                  {formatCurrency(
                    totalBySection.wisata.reduce(
                      (sum, item) => sum + item.priceValue,
                      0
                    )
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#61746c]">
                  Rata-rata Kuliner ({totalBySection.kuliner.length})
                </dt>
                <dd className="font-medium text-[#163832]">
                  {formatCurrency(
                    totalBySection.kuliner.reduce(
                      (sum, item) => sum + item.priceValue,
                      0
                    )
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#61746c]">
                  Pentas Kesenian ({totalBySection.kesenian.length})
                </dt>
                <dd className="font-medium text-[#163832]">
                  {formatCurrency(
                    totalBySection.kesenian.reduce(
                      (sum, item) => sum + item.priceValue,
                      0
                    )
                  )}
                </dd>
              </div>
            </dl>

            <div className="flex items-center justify-between gap-3 py-4">
              <span className="text-xs font-medium text-[#163832]">
                Total Estimasi
              </span>
              <span className="text-lg font-medium text-[#163832]">
                {formatCurrency(totalCost)}
              </span>
            </div>

            <button
              type="button"
              onClick={sharePlan}
              disabled={selectedItems.length === 0}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#163832] px-4 py-3 text-xs font-medium text-white transition-colors hover:bg-[#235347] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
              </svg>
              Salin &amp; Bagikan Rencana
            </button>
            <p aria-live="polite" className="mt-2 min-h-4 text-center text-[10px] text-[#235347]">
              {feedback}
            </p>

            <div className="mt-2 rounded-xl bg-[#eaf6ed] p-3 text-[10px] leading-4 text-[#3f5a53]">
              Sumber data dan lisensi foto wilayah tersedia di:
              <Link
                href="/referensi"
                className="mt-1 block font-medium text-[#163832] underline underline-offset-2"
              >
                Halaman Referensi &amp; Kredit Aset →
              </Link>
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
            <Link className="hover:text-white" href="/jelajah">
              Jelajah
            </Link>
            <Link href="/referensi" className="hover:text-white">
              Halaman Referensi &amp; Kredit Aset
            </Link>
          </nav>
        </div>
      </footer>

      {isAddDialogOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tambah destinasi ke rencana"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#051f20]/50 p-4 backdrop-blur-xs"
          onClick={() => setIsAddDialogOpen(false)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-xl flex-col rounded-[24px] bg-white p-5 shadow-[0_24px_64px_rgba(5,31,32,0.2)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#d5e6d9] pb-3">
              <div>
                <h2 className="text-lg font-medium text-[#051f20]">
                  Tambah Destinasi
                </h2>
                <p className="mt-1 text-xs text-[#61746c]">
                  Pilih tujuan untuk Hari {activeDay}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddDialogOpen(false)}
                aria-label="Tutup"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#eaf6ed] text-sm text-[#163832]"
              >
                ×
              </button>
            </div>
            <label className="mt-4 flex items-center gap-2 rounded-lg border border-[#d5e6d9] px-3 py-2">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.currentTarget.value)}
                placeholder="Cari destinasi, kuliner, atau kesenian"
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
            <div className="mt-3 flex-1 space-y-2 overflow-y-auto">
              {availableItems.map((item) => {
                const existingEntry = entries.find(
                  (entry) => entry.id === item.id
                );
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#e1ebe4] p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#051f20]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#61746c]">
                        {item.badge} · {item.subtitle}
                      </p>
                    </div>
                    {existingEntry ? (
                      <label className="flex shrink-0 items-center gap-1 text-[10px] text-[#61746c]">
                        Hari
                        <select
                          aria-label={`Pindahkan ${item.title} ke hari`}
                          value={existingEntry.day}
                          onChange={(event) =>
                            setItemDay(
                              item.id,
                              parseRouteDay(event.currentTarget.value)
                            )
                          }
                          className="cursor-pointer rounded-md border border-[#d5e6d9] bg-white px-2 py-1 text-[10px] text-[#163832]"
                        >
                          {DAYS.map((day) => (
                            <option key={day} value={day}>
                              {day}
                            </option>
                          ))}
                        </select>
                      </label>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addItem(item.id, activeDay)}
                        className="shrink-0 cursor-pointer rounded-full bg-[#163832] px-3 py-2 text-[10px] font-medium text-white hover:bg-[#235347]"
                      >
                        + Tambahkan
                      </button>
                    )}
                  </div>
                );
              })}
              {availableItems.length === 0 && (
                <p className="py-8 text-center text-sm text-[#61746c]">
                  Tidak ada destinasi yang cocok.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

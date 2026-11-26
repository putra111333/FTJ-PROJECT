"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { useRoutePlan } from "@/hooks/useRoutePlan";
import type { WonosoboItem } from "@/data/wonosobo";

const INFORMATION_SOURCES = [
  {
    name: "Dinas Pariwisata & Kebudayaan Kab. Wonosobo",
    description:
      "Data resmi jam operasional, tarif tiket masuk kawasan wisata Dieng, dan kalender event budaya tahunan.",
    label: "Data Resmi",
  },
  {
    name: "Portal Resmi Pemerintah Kabupaten Wonosobo",
    description:
      "Profil sejarah wilayah, letak geografis dataran tinggi, serta panduan akses transportasi regional.",
    label: "Referensi Wilayah",
  },
  {
    name: "Komunitas Pelestari Seni Bundengan & Lengger",
    description:
      "Arsip narasi sejarah kesenian tradisional, jadwal pementasan lokal, dan dokumentasi sanggar seni.",
    label: "Kurasi Budaya",
  },
];

const MEDIA_CREDITS = [
  {
    asset: "Panorama Telaga Warna Dieng",
    category: "Wisata",
    creator: "Wikimedia Commons / Arif Dieng",
    license: "CC BY-SA 4.0",
  },
  {
    asset: "Sajian Mie Ongklok & Sate Sapi",
    category: "Kuliner",
    creator: "Dokumentasi Kuliner Nusantara",
    license: "CC BY 4.0",
  },
  {
    asset: "Pementasan Tari Lengger Wonosobo",
    category: "Kesenian",
    creator: "Arsip Sanggar Seni Wonosobo",
    license: "CC BY-SA 4.0",
  },
];

export function ReferencesPage() {
  const router = useRouter();
  const { selectedIds } = useRoutePlan();

  const openSearchItem = (item: WonosoboItem) => {
    router.push(`/${item.section}/${encodeURIComponent(item.id)}`);
  };

  return (
    <div className="batik-page-background min-h-screen bg-[#f3f8f4]">
      <Navbar
        selectedCount={selectedIds.length}
        onSelectSearchItem={openSearchItem}
        activePage="credits"
      />

      <main className="mx-auto min-h-[calc(100vh-160px)] max-w-[1200px] px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-[28px] font-medium leading-tight tracking-[-0.02em] text-[#051f20] sm:text-[32px]">
            Referensi &amp; Kredit Aset
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#61746c]">
            Dokumentasi sumber informasi dan aset visual yang digunakan dalam
            portal Jelajah Wonosobo.
          </p>
        </header>

        <div className="mt-14 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">
          <div className="min-w-0 space-y-6">
            <section aria-labelledby="information-sources-heading">
              <h2
                id="information-sources-heading"
                className="mb-3 text-lg font-medium tracking-[-0.01em] text-[#163832]"
              >
                Sumber Data &amp; Informasi Daerah
              </h2>
              <ul className="space-y-2.5">
                {INFORMATION_SOURCES.map((source) => (
                  <li
                    key={source.name}
                    className="flex flex-col gap-3 rounded-xl border border-[#d5e6d9] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-medium text-[#173c35]">
                        {source.name}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-[#61746c]">
                        {source.description}
                      </p>
                    </div>
                    <span className="inline-flex w-fit shrink-0 rounded-md border border-[#d9e2dd] bg-[#f5f8f5] px-2.5 py-1 text-[10px] font-medium text-[#3f5a53]">
                      {source.label}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="media-credits-heading">
              <h2
                id="media-credits-heading"
                className="mb-3 text-lg font-medium tracking-[-0.01em] text-[#163832]"
              >
                Kredit Foto &amp; Dokumentasi Media
              </h2>
              <div className="overflow-x-auto rounded-xl border border-[#d5e6d9] bg-white">
                <table className="w-full min-w-[620px] border-collapse text-left text-xs">
                  <caption className="sr-only">
                    Daftar kredit foto dan dokumentasi media
                  </caption>
                  <thead className="bg-[#e7eeea] text-[10px] font-medium uppercase tracking-[0.04em] text-[#3f5a53]">
                    <tr>
                      <th scope="col" className="px-3 py-2.5">
                        Aset / Konten
                      </th>
                      <th scope="col" className="px-3 py-2.5">
                        Kategori
                      </th>
                      <th scope="col" className="px-3 py-2.5">
                        Kreator / Sumber
                      </th>
                      <th scope="col" className="px-3 py-2.5">
                        Lisensi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5ece7] text-[#425a52]">
                    {MEDIA_CREDITS.map((credit) => (
                      <tr key={credit.asset}>
                        <th
                          scope="row"
                          className="px-3 py-3 font-medium text-[#173c35]"
                        >
                          {credit.asset}
                        </th>
                        <td className="px-3 py-3">{credit.category}</td>
                        <td className="px-3 py-3">{credit.creator}</td>
                        <td className="whitespace-nowrap px-3 py-3 font-medium text-[#173c35]">
                          {credit.license}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <aside
            aria-labelledby="license-notes-heading"
            className="h-fit rounded-xl border border-[#d5e6d9] bg-white p-5"
          >
            <h2
              id="license-notes-heading"
              className="text-base font-medium text-[#173c35]"
            >
              Catatan Lisensi &amp; Penggunaan
            </h2>
            <div className="mt-3 space-y-2 text-xs leading-5 text-[#61746c]">
              <p>
                Seluruh data tarif, jam operasional, dan deskripsi destinasi
                bersifat informatif.
              </p>
              <p>
                Informasi dapat berubah sewaktu-waktu sesuai kebijakan pengelola
                setempat.
              </p>
              <p>
                Pastikan menggunakan lisensi Creative Commons dengan atribusi
                yang tercantum.
              </p>
            </div>
            <Link
              href="/"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#051f20] px-4 py-3 text-xs font-medium text-white transition-colors hover:bg-[#163832]"
            >
              <span aria-hidden="true">←</span>
              Kembali ke Beranda
            </Link>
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
            <Link className="hover:text-white" href="/referensi">
              Halaman Referensi &amp; Kredit Aset
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

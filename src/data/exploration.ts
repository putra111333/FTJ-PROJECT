import { WONOSOBO_ITEMS, type WonosoboItem } from "./wonosobo";

function getCatalogItem(
  id: string,
  overrides: Partial<WonosoboItem> = {}
): WonosoboItem {
  const item = WONOSOBO_ITEMS.find((candidate) => candidate.id === id);
  if (!item) {
    throw new Error(`Unknown Wonosobo catalog item: ${id}`);
  }
  return { ...item, ...overrides };
}

const TELAGA_WARNA_DETAILS: Partial<WonosoboItem> = {
  rank: 1,
  badge: "Wisata Alam",
  title: "Telaga Warna Dieng",
  subtitle: "Tiket: Rp 22.000",
  priceValue: 22000,
  location:
    "Jl. Dieng Km. 26, Desa Dieng Wetan, Kec. Kejajar, Kab. Wonosobo",
  hours: "Setiap Hari • 07:00–17:00 WIB",
  description:
    "Telaga vulkanik di dataran tinggi Dieng yang terkenal dengan fenomena perubahan warna air akibat kandungan belerang dan pantulan cahaya matahari. Pengunjung dapat menyusuri jalur kayu tepi danau, mengunjungi kompleks gua alam di sekitarnya, serta menikmati pemandangan dari gardu pandang Batu Ratapan Angin.\n\nWaktu kunjungan terbaik adalah pagi hari antara pukul 07:00 hingga 10:00 WIB saat kabut tipis mulai terbuka dan warna permukaan telaga tampak paling kontras.",
};

const KULINER_DETAILS: Partial<WonosoboItem> = {
  rank: 1,
  badge: "Makanan Berat",
  title: "Mie Ongklok Longkrang",
  subtitle: "Rata-rata: Rp 15.000",
  priceValue: 15000,
  location: "Jl. Pasukan Ronggolawe No. 14, Longkrang, Wonosobo",
  hours: "Setiap Hari · 09:00–17:00 WIB",
  description:
    "Hidangan mi rebus khas Wonosobo yang diracik dengan irisan kol, daun kucai segar, lalu disiram kuah kental berbumbu ebi dan gula jawa (loh). Disajikan hangat bersama tusukan sate sapi bumbu kacang dan tempe kemul yang renyah.",
};

const KESENIAN_DETAILS: Partial<WonosoboItem> = {
  rank: 1,
  badge: "Seni Tari",
  title: "Tari Lengger Wonosobo",
  subtitle: "Pentas: Sabtu, 28 Nov · 19.00",
  priceValue: 0,
  location: "Pendopo Alun-Alun Wonosobo",
  hours: "Sabtu, 28 Nov · 19.00–21.30 WIB",
  description:
    "Tarian rakyat tradisional khas Wonosobo yang menampilkan gerak dinamis penari berpasangan dan penari lengger dengan iringan alat musik calung, kendang, serta bundengan. Pertunjukan ini kerap dipentaskan dalam acara bersih desa maupun festival budaya daerah.",
};

export function resolveTourismDetail(item: WonosoboItem): WonosoboItem {
  if (item.id === "wisata-2" || item.id === "catalog-telaga-warna") {
    return { ...item, ...TELAGA_WARNA_DETAILS };
  }
  return item;
}

export function resolveCatalogDetail(item: WonosoboItem): WonosoboItem {
  if (item.section === "wisata") return resolveTourismDetail(item);
  if (item.section === "kuliner" && item.id === "kuliner-1") {
    return { ...item, ...KULINER_DETAILS };
  }
  if (item.section === "kesenian" && item.id === "kesenian-1") {
    return { ...item, ...KESENIAN_DETAILS };
  }
  return item;
}

export const EXPLORATION_ITEMS: WonosoboItem[] = [
  resolveTourismDetail(
    getCatalogItem("wisata-2", { id: "catalog-telaga-warna" })
  ),
  getCatalogItem("kuliner-1", { rank: 1 }),
  getCatalogItem("kesenian-1", { rank: 1 }),
  getCatalogItem("wisata-1", {
    id: "catalog-kawah-sikidang",
    rank: 2,
  }),
  getCatalogItem("kuliner-2", { rank: 2 }),
  {
    id: "wisata-candi-arjuna",
    section: "wisata",
    rank: 3,
    badge: "Wisata Sejarah",
    title: "Kompleks Candi Arjuna",
    subtitle: "Tiket: Rp 20.000 • 07.00–16.30",
    priceValue: 20000,
    location: "Kompleks Candi Arjuna, Dataran Tinggi Dieng",
    hours: "07.00–16.30 WIB",
    description:
      "Kompleks candi Hindu di Dataran Tinggi Dieng yang menyimpan jejak sejarah dan menjadi salah satu kawasan budaya ikonik.",
    highlights: [
      "Kompleks Candi Hindu",
      "Warisan Sejarah Dieng",
      "Dataran Tinggi Dieng",
    ],
  },
];

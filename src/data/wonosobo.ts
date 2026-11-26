export type CategorySection = "wisata" | "kuliner" | "kesenian";

export interface WonosoboItem {
  id: string;
  section: CategorySection;
  rank: number;
  badge: string;
  title: string;
  subtitle: string;
  priceValue: number;
  location: string;
  hours: string;
  description: string;
  highlights: string[];
}

export const SECTION_META: Record<
  CategorySection,
  { title: string; anchor: string; description: string }
> = {
  wisata: {
    title: "Top Rank Wisata",
    anchor: "wisata",
    description: "Destinasi alam & agrowisata dataran tinggi unggulan di Wonosobo.",
  },
  kuliner: {
    title: "Top Rank Kuliner",
    anchor: "kuliner",
    description: "Sajian hangat autentik dan oleh-oleh khas lereng pegunungan.",
  },
  kesenian: {
    title: "Top Rank Kesenian",
    anchor: "kesenian",
    description: "Warisan tari, tradisi adat, dan musik rakyat yang masih lestari.",
  },
};

export const WONOSOBO_ITEMS: WonosoboItem[] = [
  // Top Rank Wisata
  {
    id: "wisata-1",
    section: "wisata",
    rank: 1,
    badge: "Wisata Alam",
    title: "Kawah Sikidang Dieng",
    subtitle: "Tiket: Rp 22.000",
    priceValue: 22000,
    location: "Dieng Kulon, Kec. Batur / Perbatasan Wonosobo",
    hours: "07.00 – 17.00 WIB",
    description:
      "Kawah vulkanik aktif dengan jembatan kayu panjang yang aman untuk menyusuri kepulan uap belerang dan lanskap perbukitan Dieng.",
    highlights: ["Jembatan Kayu Ikonik", "Fenomena Geotermal", "Spot Foto Sunrise"],
  },
  {
    id: "wisata-2",
    section: "wisata",
    rank: 2,
    badge: "Wisata Alam",
    title: "Telaga Warna & Pengilon",
    subtitle: "Tiket: Rp 15.000",
    priceValue: 15000,
    location: "Desa Dieng Wetan, Kec. Kejajar, Wonosobo",
    hours: "06.00 – 17.00 WIB",
    description:
      "Dua telaga berdampingan dengan karakter kontras: Telaga Warna yang memantulkan spektrum kehijauan hingga biru serta Telaga Pengilon yang jernih.",
    highlights: ["Batu Pandang Ratapan Angin", "Jalur Trekking Ringan", "Udara Sejuk 15°C"],
  },
  {
    id: "wisata-3",
    section: "wisata",
    rank: 3,
    badge: "Agrowisata",
    title: "Kebun Teh Tambi",
    subtitle: "Tiket: Rp 10.000",
    priceValue: 10000,
    location: "Desa Tambi, Kec. Kejajar, Wonosobo",
    hours: "07.00 – 17.00 WIB",
    description:
      "Hamparan perkebunan teh berlatar gagahnya Gunung Sindoro dengan jembatan kayu estetik dan wisata edukasi pengolahan daun teh.",
    highlights: ["Latar Gunung Sindoro", "Tur Pabrik Teh", "Jalur Jalan Pagi"],
  },

  // Top Rank Kuliner
  {
    id: "kuliner-1",
    section: "kuliner",
    rank: 1,
    badge: "Makanan Berat",
    title: "Mie Ongklok Longkrang",
    subtitle: "Rata-rata: Rp 15.000",
    priceValue: 15000,
    location: "Jl. Pasukan Ronggolawe, Longkrang, Wonosobo",
    hours: "09.00 – 20.00 WIB",
    description:
      "Mie rebus khas Wonosobo yang diracik dengan kuah kental berbumbu ebi dan kacang, disajikan hangat bersama sate sapi dan tempe kemul.",
    highlights: ["Kuah Kental Ebi-Kacang", "Pendamping Sate Sapi", "Resep Legendaris"],
  },
  {
    id: "kuliner-2",
    section: "kuliner",
    rank: 2,
    badge: "Oleh-oleh",
    title: "Carica Dieng Khas",
    subtitle: "Rata-rata: Rp 25.000",
    priceValue: 25000,
    location: "Sentra Oleh-oleh Kejajar & Kota Wonosobo",
    hours: "08.00 – 21.00 WIB",
    description:
      "Olahan buah pepaya gunung (Vasconcellea pubescens) yang hanya tumbuh subur di dataran tinggi Dieng, beraroma segar dalam sirup gula alami.",
    highlights: ["Buah Endemik Dieng", "Kemasan Praktis", "Segar Disajikan Dingin"],
  },
  {
    id: "kuliner-3",
    section: "kuliner",
    rank: 3,
    badge: "Jajanan Khas",
    title: "Tempe Kemul Hangat",
    subtitle: "Rata-rata: Rp 5.000",
    priceValue: 5000,
    location: "Kawasan Alun-alun & Pasar Induk Wonosobo",
    hours: "06.00 – 22.00 WIB",
    description:
      "Tempe tipis berselimut tepung kunyit, kucai, dan ketumbar yang digoreng renyah keemasan—teman wajib menyantap mie ongklok di hawa dingin.",
    highlights: ["Aroma Kucai & Kunyit", "Tekstur Renyah Hangat", "Camilan Merakyat"],
  },

  // Top Rank Kesenian
  {
    id: "kesenian-1",
    section: "kesenian",
    rank: 1,
    badge: "Seni Tari",
    title: "Tari Topeng Lengger",
    subtitle: "Pentas: Sabtu, 28 Nov • 19.00",
    priceValue: 0,
    location: "Pendopo Kabupaten & Sanggar Budaya Wonosobo",
    hours: "Sabtu, 28 Nov • 19.00 WIB",
    description:
      "Tarian rakyat klasik yang memadukan gerak luwes penari dengan ragam topeng berkarakter simbolis, diiringi gamelan laras pelog-slendro.",
    highlights: ["Iringan Gamelan Live", "Filosofi Topeng Tradisi", "Warisan Budaya Takbenda"],
  },
  {
    id: "kesenian-2",
    section: "kesenian",
    rank: 2,
    badge: "Tradisi Adat",
    title: "Ruwatan Rambut Gimbal",
    subtitle: "Pentas: Sabtu, 05 Des • 09.00",
    priceValue: 0,
    location: "Kompleks Candi Arjuna, Dataran Tinggi Dieng",
    hours: "Sabtu, 05 Des • 09.00 WIB",
    description:
      "Upacara adat sakral pemotongan rambut gimbal anak-anak Dieng setelah permintaan khusus sang anak dipenuhi sebagai doa keselamatan.",
    highlights: ["Prosesi Adat Sakral", "Kirab Budaya Dieng", "Daya Tarik Nusantara"],
  },
  {
    id: "kesenian-3",
    section: "kesenian",
    rank: 3,
    badge: "Musik Tradisi",
    title: "Bundengan Wonosobo",
    subtitle: "Pentas: Sabtu, 12 Des • 20.00",
    priceValue: 0,
    location: "Sanggar Kesenian Desa Ngadirojo, Wonosobo",
    hours: "Sabtu, 12 Des • 20.00 WIB",
    description:
      "Alat musik petik dan pukul unik berbahan bambu serta ijuk yang awalnya digunakan penggembala itik, menghasilkan bunyi menyerupai gamelan.",
    highlights: ["Instrumen Langka Unik", "Akustik Bambu & Ijuk", "Pertunjukan Intim"],
  },
];

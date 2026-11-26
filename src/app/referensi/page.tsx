import type { Metadata } from "next";
import { ReferencesPage } from "@/components/ReferencesPage";

export const metadata: Metadata = {
  title: "Referensi & Kredit Aset | Jelajah Wonosobo",
  description:
    "Sumber informasi daerah dan kredit foto serta dokumentasi media pada portal Jelajah Wonosobo.",
};

export default function ReferencesRoute() {
  return <ReferencesPage />;
}

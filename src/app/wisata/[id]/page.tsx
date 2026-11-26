import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  EXPLORATION_ITEMS,
  resolveCatalogDetail,
} from "@/data/exploration";
import { WONOSOBO_ITEMS, type WonosoboItem } from "@/data/wonosobo";
import { CatalogDetailPage } from "@/components/CatalogDetailPage";

const TOURISM_ITEMS = [
  ...WONOSOBO_ITEMS.filter((item) => item.section === "wisata"),
  ...EXPLORATION_ITEMS.filter((item) => item.section === "wisata"),
];

function findTourismItem(id: string): WonosoboItem | undefined {
  return TOURISM_ITEMS.find((item) => item.id === id);
}

export function generateStaticParams() {
  return TOURISM_ITEMS.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = findTourismItem(id);
  return {
    title: item
      ? `${resolveCatalogDetail(item).title} | Jelajah Wonosobo`
      : "Wisata | Jelajah Wonosobo",
    description: item ? resolveCatalogDetail(item).description : undefined,
  };
}

export default async function TourismDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = findTourismItem(id);
  if (!item) notFound();

  return <CatalogDetailPage item={resolveCatalogDetail(item)} />;
}

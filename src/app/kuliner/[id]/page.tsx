import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogDetailPage } from "@/components/CatalogDetailPage";
import { EXPLORATION_ITEMS, resolveCatalogDetail } from "@/data/exploration";
import { WONOSOBO_ITEMS, type WonosoboItem } from "@/data/wonosobo";

const CULINARY_ITEMS = Array.from(
  new Map(
    [...WONOSOBO_ITEMS, ...EXPLORATION_ITEMS]
      .filter((item) => item.section === "kuliner")
      .map((item) => [item.id, item])
  ).values()
);

function findCulinaryItem(id: string): WonosoboItem | undefined {
  return CULINARY_ITEMS.find((item) => item.id === id);
}

export function generateStaticParams() {
  return CULINARY_ITEMS.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = findCulinaryItem(id);
  const detail = item ? resolveCatalogDetail(item) : undefined;
  return {
    title: detail
      ? `${detail.title} | Jelajah Wonosobo`
      : "Kuliner | Jelajah Wonosobo",
    description: detail?.description,
  };
}

export default async function CulinaryDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = findCulinaryItem(id);
  if (!item) notFound();

  return <CatalogDetailPage item={resolveCatalogDetail(item)} />;
}

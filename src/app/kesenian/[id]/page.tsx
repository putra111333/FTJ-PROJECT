import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogDetailPage } from "@/components/CatalogDetailPage";
import { EXPLORATION_ITEMS, resolveCatalogDetail } from "@/data/exploration";
import { WONOSOBO_ITEMS, type WonosoboItem } from "@/data/wonosobo";

const ART_ITEMS = Array.from(
  new Map(
    [...WONOSOBO_ITEMS, ...EXPLORATION_ITEMS]
      .filter((item) => item.section === "kesenian")
      .map((item) => [item.id, item])
  ).values()
);

function findArtItem(id: string): WonosoboItem | undefined {
  return ART_ITEMS.find((item) => item.id === id);
}

export function generateStaticParams() {
  return ART_ITEMS.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = findArtItem(id);
  const detail = item ? resolveCatalogDetail(item) : undefined;
  return {
    title: detail
      ? `${detail.title} | Jelajah Wonosobo`
      : "Kesenian | Jelajah Wonosobo",
    description: detail?.description,
  };
}

export default async function ArtDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = findArtItem(id);
  if (!item) notFound();

  return <CatalogDetailPage item={resolveCatalogDetail(item)} />;
}

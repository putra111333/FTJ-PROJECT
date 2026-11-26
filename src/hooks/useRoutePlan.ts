"use client";

import { useEffect, useMemo, useState } from "react";
import {
  EXPLORATION_ITEMS,
  resolveCatalogDetail,
} from "@/data/exploration";
import { WONOSOBO_ITEMS, type WonosoboItem } from "@/data/wonosobo";

export type RouteDay = 1 | 2 | 3;

export interface RoutePlanEntry {
  id: string;
  day: RouteDay;
  time: string;
  completed: boolean;
}

const STORAGE_KEY = "jelajah-wonosobo-plan-v1";
const DEFAULT_TIME: Record<WonosoboItem["section"], string> = {
  wisata: "09:00",
  kuliner: "12:30",
  kesenian: "19:00",
};
const ITEM_ID_ALIASES: Record<string, string> = {
  "wisata-1": "catalog-kawah-sikidang",
  "wisata-2": "catalog-telaga-warna",
};

const ALL_ITEMS_BY_ID = new Map(
  [...WONOSOBO_ITEMS, ...EXPLORATION_ITEMS].map((item) => [item.id, item])
);

export const ROUTE_PLAN_ITEMS = Array.from(
  new Map(
    [...WONOSOBO_ITEMS, ...EXPLORATION_ITEMS].map((item) => [item.id, item])
  ).values()
)
  .filter(
    (item) => !Object.prototype.hasOwnProperty.call(ITEM_ID_ALIASES, item.id)
  )
  .map(resolveCatalogDetail);

const ITEMS_BY_ID = new Map(ROUTE_PLAN_ITEMS.map((item) => [item.id, item]));

function canonicalItemId(id: string) {
  return ITEM_ID_ALIASES[id] ?? id;
}

function findRouteItem(id: string) {
  return ITEMS_BY_ID.get(canonicalItemId(id)) ?? ALL_ITEMS_BY_ID.get(id);
}

function isRouteDay(value: unknown): value is RouteDay {
  return value === 1 || value === 2 || value === 3;
}

function isRoutePlanEntry(value: unknown): value is RoutePlanEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.id === "string" &&
    isRouteDay(entry.day) &&
    typeof entry.time === "string" &&
    /^\d{2}:\d{2}$/.test(entry.time) &&
    typeof entry.completed === "boolean"
  );
}

export function useRoutePlan() {
  const [entries, setEntries] = useState<RoutePlanEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedEntries = window.localStorage.getItem(STORAGE_KEY);
    if (storedEntries) {
      try {
        const parsed: unknown = JSON.parse(storedEntries);
        if (!Array.isArray(parsed)) {
          throw new Error("Stored route plan must be an array.");
        }

        const knownEntries: RoutePlanEntry[] = [];
        for (const value of parsed) {
          if (!isRoutePlanEntry(value)) continue;
          const id = canonicalItemId(value.id);
          if (
            !ITEMS_BY_ID.has(id) ||
            knownEntries.some((entry) => entry.id === id)
          ) {
            continue;
          }
          knownEntries.push({ ...value, id });
        }
        if (knownEntries.length !== parsed.length) {
          console.error(
            "Some saved route plan entries were invalid or no longer exist."
          );
        }
        setEntries(knownEntries);
      } catch (error) {
        console.error("Unable to read the saved Wonosobo route plan.", error);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries, isLoaded]);

  const selectedIds = useMemo(
    () => entries.map((entry) => entry.id),
    [entries]
  );
  const isSelected = (id: string) =>
    selectedIds.includes(canonicalItemId(id));
  const selectedItems = useMemo(
    () =>
      entries.flatMap((entry) => {
        const item = ITEMS_BY_ID.get(entry.id);
        return item ? [item] : [];
      }),
    [entries]
  );

  const addItem = (id: string, day: RouteDay = 1) => {
    const item = findRouteItem(id);
    if (!item) throw new Error(`Unknown Wonosobo route item: ${id}`);
    const routeId = canonicalItemId(id);
    setEntries((previous) =>
      previous.some((entry) => entry.id === routeId)
        ? previous
        : [
            ...previous,
            {
              id: routeId,
              day,
              time: DEFAULT_TIME[item.section],
              completed: false,
            },
          ]
    );
  };

  const toggleItem = (id: string) => {
    const item = findRouteItem(id);
    if (!item) throw new Error(`Unknown Wonosobo route item: ${id}`);
    const routeId = canonicalItemId(id);
    setEntries((previous) =>
      previous.some((entry) => entry.id === routeId)
        ? previous.filter((entry) => entry.id !== routeId)
        : [
            ...previous,
            {
              id: routeId,
              day: 1,
              time: DEFAULT_TIME[item.section],
              completed: false,
            },
          ]
    );
  };

  const removeItem = (id: string) => {
    const routeId = canonicalItemId(id);
    setEntries((previous) =>
      previous.filter((entry) => entry.id !== routeId)
    );
  };

  const clearAll = () => setEntries([]);

  const setItemDay = (id: string, day: RouteDay) => {
    const routeId = canonicalItemId(id);
    setEntries((previous) =>
      previous.map((entry) =>
        entry.id === routeId ? { ...entry, day } : entry
      )
    );
  };

  const setItemCompleted = (id: string, completed: boolean) => {
    const routeId = canonicalItemId(id);
    setEntries((previous) =>
      previous.map((entry) =>
        entry.id === routeId ? { ...entry, completed } : entry
      )
    );
  };

  const reorderDay = (day: RouteDay, draggedId: string, targetId: string) => {
    setEntries((previous) => {
      const dayEntries = previous.filter((entry) => entry.day === day);
      const fromIndex = dayEntries.findIndex((entry) => entry.id === draggedId);
      const toIndex = dayEntries.findIndex((entry) => entry.id === targetId);
      if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) {
        return previous;
      }

      const [draggedEntry] = dayEntries.splice(fromIndex, 1);
      dayEntries.splice(toIndex, 0, draggedEntry);
      let nextIndex = 0;
      return previous.map((entry) =>
        entry.day === day ? dayEntries[nextIndex++] : entry
      );
    });
  };

  return {
    entries,
    isLoaded,
    selectedIds,
    selectedItems,
    isSelected,
    addItem,
    toggleItem,
    removeItem,
    clearAll,
    setItemDay,
    setItemCompleted,
    reorderDay,
  };
}

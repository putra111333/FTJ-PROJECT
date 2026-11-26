import type { Metadata } from "next";
import { RoutePlanPage } from "@/components/RoutePlanPage";

export const metadata: Metadata = {
  title: "Rencana Jelajah | Jelajah Wonosobo",
  description: "Atur jadwal, destinasi, dan estimasi biaya perjalanan Anda di Wonosobo.",
};

export default function RoutePlanRoute() {
  return <RoutePlanPage />;
}

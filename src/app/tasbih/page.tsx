import type { Metadata } from "next";
import TasbihClient from "@/components/TasbihClient";

export const metadata: Metadata = {
  title: "Tasbih Digital - Al-Qur'an Digital",
  description:
    "Penghitung tasbih digital interaktif dengan target 33x, 99x, 100x, dan pilihan bacaan dzikir.",
};

export default function TasbihPage() {
  return <TasbihClient />;
}

import type { Metadata } from "next";
import KiblatClient from "@/components/KiblatClient";

export const metadata: Metadata = {
  title: "Arah Kiblat - Al-Qur'an Digital",
  description:
    "Penunjuk arah kiblat interaktif berbasis lokasi perangkat, pilihan kota di Indonesia, dan input koordinat manual.",
};

export default function KiblatPage() {
  return <KiblatClient />;
}

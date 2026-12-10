import type { Metadata } from "next";
import KalenderClient from "@/components/KalenderClient";

export const metadata: Metadata = {
  title: "Kalender Hijriah & Puasa Sunnah - Al-Qur'an Digital",
  description:
    "Penanggalan Hijriah hari ini beserta pengingat jadwal puasa sunnah Senin-Kamis dan Ayyamul Bidh.",
};

export default function KalenderPage() {
  return <KalenderClient />;
}

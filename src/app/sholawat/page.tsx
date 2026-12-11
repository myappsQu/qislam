import type { Metadata } from "next";
import SholawatClient from "@/components/SholawatClient";

export const metadata: Metadata = {
  title: "Sholawat & Maulid Diba' - Al-Qur'an Digital",
  description:
    "Bacaan sholawat pilihan (Ibrahimiyah, Nariyah, Tibbil Qulub, Badar, Munjiyat) dan Maulid Diba' lengkap dengan Arab, Latin, dan terjemahan.",
};

export default function SholawatPage() {
  return <SholawatClient />;
}

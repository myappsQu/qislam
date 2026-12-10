import type { Metadata } from "next";
import MushafClient from "@/components/MushafClient";

export const metadata: Metadata = {
  title: "Mushaf 604 Halaman (Murojaah) - Al-Qur'an Digital",
  description:
    "Tampilan Al-Qur'an per halaman (1–604) standar Mushaf Madinah untuk murojaah hafalan lengkap dengan pilihan Juz dan mode uji hafalan.",
};

export default function MushafPage() {
  return <MushafClient />;
}

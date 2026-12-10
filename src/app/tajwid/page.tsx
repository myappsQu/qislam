import type { Metadata } from "next";
import TajwidClient from "@/components/TajwidClient";

export const metadata: Metadata = {
  title: "Panduan Tajwid & Idgham - Al-Qur'an Digital",
  description:
    "Panduan lengkap ilmu tajwid: hukum Nun Mati, Mim Mati, macam-macam Idgham, Qalqalah, dan Mad beserta contohnya.",
};

export default function TajwidPage() {
  return <TajwidClient />;
}

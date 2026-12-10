import type { Metadata } from "next";
import PengaturanClient from "@/components/PengaturanClient";

export const metadata: Metadata = {
  title: "Pengaturan - Al-Qur'an Digital",
  description:
    "Atur tema tampilan, mode baca buku atau daftar, ukuran teks Arab, qari, dan jumlah ayat per halaman.",
};

export default function PengaturanPage() {
  return <PengaturanClient />;
}

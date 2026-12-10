import type { Metadata } from "next";
import DoaClient from "@/components/DoaClient";

export const metadata: Metadata = {
  title: "Doa-Doa Harian - Al-Qur'an Digital",
  description:
    "Kumpulan doa harian lengkap dengan teks Arab, transliterasi latin, terjemahan Indonesia, dan keterangan dalil.",
};

export default function DoaPage() {
  return <DoaClient />;
}

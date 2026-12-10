import type { Metadata } from "next";
import AsmaulHusnaClient from "@/components/AsmaulHusnaClient";

export const metadata: Metadata = {
  title: "Asmaul Husna (99 Nama Allah) - Al-Qur'an Digital",
  description:
    "99 Asmaul Husna lengkap dengan teks Arab, transliterasi latin, dan artinya dalam Bahasa Indonesia.",
};

export default function AsmaulHusnaPage() {
  return <AsmaulHusnaClient />;
}

import type { Metadata } from "next";
import DzikirClient from "@/components/DzikirClient";

export const metadata: Metadata = {
  title: "Dzikir Pagi & Petang - Al-Qur'an Digital",
  description:
    "Bacaan dzikir pagi dan petang sesuai sunnah lengkap dengan teks Arab, latin, arti, dan penghitung dzikir.",
};

export default function DzikirPage() {
  return <DzikirClient />;
}

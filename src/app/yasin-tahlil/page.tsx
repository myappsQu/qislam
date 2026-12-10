import type { Metadata } from "next";
import YasinTahlilClient from "@/components/YasinTahlilClient";
import { getSuratById } from "@/lib/equran";

export const metadata: Metadata = {
  title: "Yasin & Tahlil - Al-Qur'an Digital",
  description:
    "Bacaan Surat Yasin (83 ayat) beserta rangkaian Tahlil lengkap dengan teks Arab, latin, terjemahan Indonesia, dan murottal.",
};

export default async function YasinTahlilPage() {
  const yasin = await getSuratById(36);

  return <YasinTahlilClient yasin={yasin} />;
}

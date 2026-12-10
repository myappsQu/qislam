import type { Metadata } from "next";
import ZakatClient from "@/components/ZakatClient";

export const metadata: Metadata = {
  title: "Kalkulator Zakat - Al-Qur'an Digital",
  description:
    "Kalkulator Zakat Penghasilan, Zakat Maal, dan Zakat Fitrah sesuai nisab 85 gram emas.",
};

export default function ZakatPage() {
  return <ZakatClient />;
}

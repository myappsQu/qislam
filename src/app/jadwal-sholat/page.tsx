import type { Metadata } from "next";
import JadwalSholatClient from "@/components/JadwalSholatClient";

export const metadata: Metadata = {
  title: "Jadwal Sholat - Al-Qur'an Digital",
  description:
    "Jadwal waktu sholat harian dan bulanan untuk seluruh provinsi dan kabupaten/kota di Indonesia.",
};

export default function JadwalSholatPage() {
  return <JadwalSholatClient />;
}

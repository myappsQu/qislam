import type { Metadata } from "next";
import TuntunanSholatClient from "@/components/TuntunanSholatClient";

export const metadata: Metadata = {
  title: "Tuntunan Sholat Lengkap - Al-Qur'an Digital",
  description:
    "Panduan lengkap tata cara wudhu, niat sholat 5 waktu, bacaan gerakan sholat, dan dzikir setelah sholat.",
};

export default function TuntunanSholatPage() {
  return <TuntunanSholatClient />;
}

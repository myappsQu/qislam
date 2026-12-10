import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SuratHubClient from "@/components/SuratHubClient";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { getAllSurat } from "@/lib/equran";

export const metadata: Metadata = {
  title: "Daftar Surat & Mushaf 604 Halaman - Al-Qur'an Digital",
  description:
    "Baca 114 surat Al-Qur'an lengkap atau tampilan per halaman (Mushaf 604 halaman) untuk murojaah hafidz.",
};

export default async function SuratIndexPage() {
  const suratList = await getAllSurat();

  return (
    <div className="min-h-screen">
      <header
        style={{
          backgroundColor: "var(--bg-page)",
          borderColor: "var(--border-subtle)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex max-w-[800px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            style={{ color: "var(--text-primary)" }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Menu Utama</span>
          </Link>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[800px] px-4 py-6 sm:px-6 sm:py-8">
        <SuratHubClient suratList={suratList} />
      </main>
    </div>
  );
}

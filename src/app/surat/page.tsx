import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SuratListClient from "@/components/SuratListClient";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { getAllSurat } from "@/lib/equran";

export const metadata: Metadata = {
  title: "Daftar Surat Al-Qur'an - Al-Qur'an Digital",
  description:
    "Daftar lengkap 114 surat Al-Qur'an beserta arti, jumlah ayat, tempat turun, dan pencarian cepat.",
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
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1
              style={{ color: "var(--text-primary)" }}
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Daftar Surat Al-Qur&apos;an
            </h1>
            <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
              Pilih salah satu dari 114 surat untuk mulai membaca.
            </p>
          </div>

          <Link
            href="/mushaf"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--accent)",
            }}
            className="rounded-xl border px-3.5 py-2 text-xs font-semibold transition hover:opacity-85"
          >
            Mode Mushaf 604 Hal →
          </Link>
        </div>

        <SuratListClient suratList={suratList} />
      </main>
    </div>
  );
}

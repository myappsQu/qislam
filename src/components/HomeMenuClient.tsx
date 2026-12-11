"use client";

import Link from "next/link";
import {
  BookMarked,
  BookOpen,
  Calculator,
  CalendarDays,
  CircleDot,
  Clock,
  Compass,
  GraduationCap,
  HandHeart,
  Heart,
  ListChecks,
  ScrollText,
  Settings,
  Sparkles,
  Sun,
} from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import PrayerProgressBanner from "./PrayerProgressBanner";
import ThemeSwitcher from "./ThemeSwitcher";

const MENU_ITEMS = [
  // 1. Al-Qur'an & Bacaan
  {
    href: "/surat",
    title: "Baca Al-Qur'an",
    description: "114 surat & tampilan Mushaf 604 halaman (murojaah) lengkap dengan audio.",
    icon: BookOpen,
    ready: true,
  },
  {
    href: "/bookmark",
    title: "Bookmark",
    description: "Kumpulan ayat favorit yang Anda simpan.",
    icon: Heart,
    ready: true,
  },
  {
    href: "/yasin-tahlil",
    title: "Yasin & Tahlil",
    description: "Bacaan Surat Yasin (83 ayat) dan rangkaian Tahlil lengkap.",
    icon: BookMarked,
    ready: true,
  },
  {
    href: "/sholawat",
    title: "Sholawat & Diba'",
    description: "Sholawat pilihan & bacaan Maulid ad-Diba'i lengkap.",
    icon: ScrollText,
    ready: true,
  },
  {
    href: "/tajwid",
    title: "Panduan Tajwid",
    description: "Hukum Idgham, Nun Mati, Mim Mati, Qalqalah, dan Mad beserta contoh.",
    icon: GraduationCap,
    ready: true,
  },
  // 2. Sholat & Kiblat
  {
    href: "/jadwal-sholat",
    title: "Jadwal Sholat",
    description: "Jadwal waktu sholat harian & bulanan sesuai wilayah Anda.",
    icon: Clock,
    ready: true,
  },
  {
    href: "/kiblat",
    title: "Arah Kiblat",
    description: "Penunjuk arah kiblat berdasarkan lokasi perangkat.",
    icon: Compass,
    ready: true,
  },
  {
    href: "/tuntunan-sholat",
    title: "Tuntunan Sholat",
    description: "Wudhu, niat 5 waktu, bacaan gerakan sholat, dan dzikir.",
    icon: ListChecks,
    ready: true,
  },
  // 3. Doa & Dzikir
  {
    href: "/doa",
    title: "Doa-Doa Harian",
    description: "Kumpulan doa harian beserta arti dan dalilnya.",
    icon: HandHeart,
    ready: true,
  },
  {
    href: "/dzikir",
    title: "Dzikir Pagi & Petang",
    description: "Bacaan dzikir pagi dan petang lengkap dengan penghitung tasbih.",
    icon: Sun,
    ready: true,
  },
  {
    href: "/tasbih",
    title: "Tasbih Digital",
    description: "Penghitung dzikir target 33x/99x/bebas dengan efek getar.",
    icon: CircleDot,
    ready: true,
  },
  {
    href: "/asmaul-husna",
    title: "Asmaul Husna",
    description: "99 Nama Allah lengkap dengan Arab, latin, dan artinya.",
    icon: Sparkles,
    ready: true,
  },
  // 4. Alat Bantu & Pengaturan
  {
    href: "/kalender",
    title: "Kalender Hijriah",
    description: "Tanggal Hijriah hari ini & jadwal puasa sunnah.",
    icon: CalendarDays,
    ready: true,
  },
  {
    href: "/zakat",
    title: "Kalkulator Zakat",
    description: "Hitung Zakat Penghasilan, Maal, dan Fitrah.",
    icon: Calculator,
    ready: true,
  },
  {
    href: "/pengaturan",
    title: "Pengaturan",
    description: "Atur tema baca, ukuran font Arab, mode buku, dan qari.",
    icon: Settings,
    ready: true,
  },
];

export default function HomeMenuClient() {
  const lastRead = useAppSelector((state) => state.reader.lastRead);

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
          <span
            style={{ color: "var(--text-primary)" }}
            className="text-sm font-bold tracking-tight"
          >
            Al-Qur&apos;an Digital
          </span>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[960px] px-3 py-3 sm:px-6 sm:py-5">
        <PrayerProgressBanner />

        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="relative mb-3 overflow-hidden rounded-2xl border p-4 sm:mb-4 sm:p-5"
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="home-arabesque"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M24 0L48 24L24 48L0 24Z M24 8L40 24L24 40L8 24Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle cx="24" cy="24" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#home-arabesque)" />
          </svg>

          <div className="relative">
            <p
              style={{ color: "var(--accent)" }}
              className="text-[11px] font-semibold uppercase tracking-widest"
            >
              Menu Utama
            </p>
            <h1
              style={{ color: "var(--text-primary)" }}
              className="mt-1 text-xl font-bold sm:text-2xl"
            >
              Al-Qur&apos;an &amp; Ibadah Harian
            </h1>
            <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs sm:text-sm">
              Panduan ibadah harian lengkap: Al-Qur&apos;an, doa &amp; dzikir, jadwal &amp;
              tuntunan sholat, kiblat, serta alat bantu ibadah.
            </p>
          </div>
        </section>

        {lastRead && (
          <Link
            href={`/surat/${lastRead.suratNomor}#ayat-${lastRead.ayatNomor}`}
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--accent)",
            }}
            className="mb-3 flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition hover:opacity-90 sm:mb-4"
          >
            <div className="flex items-center gap-2.5">
              <span
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
              >
                <BookOpen className="h-4 w-4" />
              </span>
              <div>
                <p
                  style={{ color: "var(--accent)" }}
                  className="text-[10px] font-semibold uppercase tracking-wider"
                >
                  Terakhir Dibaca
                </p>
                <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
                  QS. {lastRead.suratNamaLatin} • Ayat {lastRead.ayatNomor}
                </p>
              </div>
            </div>
            <span style={{ color: "var(--accent)" }} className="shrink-0 text-xs font-medium sm:text-sm">
              Lanjutkan →
            </span>
          </Link>
        )}

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
                className="group flex flex-col justify-between gap-2 rounded-xl border p-3 transition hover:opacity-90 sm:p-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--accent)",
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h2
                    style={{ color: "var(--text-primary)" }}
                    className="text-xs font-semibold leading-tight sm:text-sm"
                  >
                    {item.title}
                  </h2>
                </div>

                <p
                  style={{ color: "var(--text-muted)" }}
                  className="line-clamp-2 text-[11px] leading-snug"
                >
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}

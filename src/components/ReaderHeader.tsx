"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, ChevronDown, ChevronUp, Home, Lightbulb, List } from "lucide-react";
import type { SuratSummary } from "@/lib/equran";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  decreaseFontScale,
  increaseFontScale,
  resetFontScale,
  setViewMode,
  toggleKeepScreenOn,
} from "@/store/readerSlice";
import ThemeSwitcher from "./ThemeSwitcher";

interface ReaderHeaderProps {
  suratList: SuratSummary[];
  currentSuratNomor: number;
  jumlahAyat: number;
  onJumpToAyat: (ayatNomor: number) => void;
}

export default function ReaderHeader({
  suratList,
  currentSuratNomor,
  jumlahAyat,
  onJumpToAyat,
}: ReaderHeaderProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { fontScale, viewMode, keepScreenOn } = useAppSelector((state) => state.reader);
  const [isControlsHidden, setIsControlsHidden] = useState(false);

  const currentSurat = suratList.find((s) => s.nomor === currentSuratNomor);

  return (
    <header
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-subtle)",
      }}
      className="sticky top-0 z-30 border-b"
    >
      <div className="mx-auto max-w-[800px] px-4 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <Link
              href="/"
              aria-label="Kembali ke Menu Utama"
              title="Menu Utama"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-primary)",
                borderColor: "var(--border-subtle)",
              }}
              className="inline-flex shrink-0 items-center justify-center rounded-lg border p-1.5 transition hover:opacity-80"
            >
              <Home className="h-3.5 w-3.5" />
            </Link>

            <span style={{ color: "var(--text-primary)" }} className="truncate font-semibold">
              {currentSuratNomor}. {currentSurat?.namaLatin ?? "Surat"}
            </span>
            <span style={{ color: "var(--text-muted)" }} className="shrink-0">
              • {jumlahAyat} Ayat
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsControlsHidden((prev) => !prev)}
            aria-expanded={!isControlsHidden}
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition hover:opacity-85"
          >
            {isControlsHidden ? (
              <>
                <span>Tampilkan Kontrol</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                <span>Sembunyikan</span>
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        {!isControlsHidden && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex w-full items-center gap-1.5 sm:w-auto">
              <select
                aria-label="Pilih Surah"
                value={currentSuratNomor}
                onChange={(e) => router.push(`/surat/${e.target.value}`)}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-primary)",
                  borderColor: "var(--border-subtle)",
                }}
                className="min-w-0 flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium focus:outline-none sm:max-w-[165px] sm:flex-initial"
              >
                {suratList.map((s) => (
                  <option key={s.nomor} value={s.nomor}>
                    {s.nomor}. {s.namaLatin}
                  </option>
                ))}
              </select>

              <select
                aria-label="Pilih Ayat"
                defaultValue=""
                onChange={(e) => {
                  const num = Number(e.target.value);
                  if (num >= 1) onJumpToAyat(num);
                }}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-primary)",
                  borderColor: "var(--border-subtle)",
                }}
                className="shrink-0 rounded-lg border px-2 py-1.5 text-xs font-medium focus:outline-none"
              >
                <option value="" disabled>
                  Ayat (1–{jumlahAyat})
                </option>
                {Array.from({ length: jumlahAyat }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num}>
                    Ayat {num}
                  </option>
                ))}
              </select>
            </div>

        <div className="flex w-full flex-wrap items-center gap-1.5 sm:w-auto sm:justify-end">
          <div
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
            className="flex items-center rounded-lg border p-0.5"
            role="group"
            aria-label="Mode baca"
          >
            <button
              type="button"
              onClick={() => dispatch(setViewMode("book"))}
              title="Mode Buku (Slide)"
              aria-label="Mode Buku"
              aria-pressed={viewMode === "book"}
              style={
                viewMode === "book"
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { color: "var(--text-muted)" }
              }
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Buku</span>
            </button>
            <button
              type="button"
              onClick={() => dispatch(setViewMode("list"))}
              title="Mode Daftar"
              aria-label="Mode Daftar"
              aria-pressed={viewMode === "list"}
              style={
                viewMode === "list"
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { color: "var(--text-muted)" }
              }
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition"
            >
              <List className="h-3.5 w-3.5" />
              <span>Daftar</span>
            </button>
          </div>

          <div
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
            className="flex items-center rounded-lg border p-0.5"
            role="group"
            aria-label="Ukuran font Arab"
          >
            <button
              type="button"
              onClick={() => dispatch(decreaseFontScale())}
              disabled={fontScale === "sm"}
              aria-label="Perkecil teks Arab"
              style={{ color: "var(--text-primary)" }}
              className="rounded-md px-2 py-1 text-xs font-semibold disabled:opacity-35"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => dispatch(resetFontScale())}
              disabled={fontScale === "md"}
              aria-label="Ukuran teks Arab default"
              title="Kembalikan ke ukuran default"
              style={{ color: "var(--text-muted)" }}
              className="rounded-md px-1.5 py-1 text-[11px] font-medium disabled:opacity-35"
            >
              Default
            </button>
            <button
              type="button"
              onClick={() => dispatch(increaseFontScale())}
              disabled={fontScale === "xl"}
              aria-label="Perbesar teks Arab"
              style={{ color: "var(--text-primary)" }}
              className="rounded-md px-2 py-1 text-xs font-semibold disabled:opacity-35"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleKeepScreenOn())}
            aria-pressed={keepScreenOn}
            aria-label={
              keepScreenOn
                ? "Layar tetap menyala aktif (ketuk untuk matikan)"
                : "Layar tetap menyala nonaktif (ketuk untuk aktifkan)"
            }
            title={
              keepScreenOn
                ? "Layar tetap menyala saat membaca (Aktif)"
                : "Layar tetap menyala saat membaca (Nonaktif)"
            }
            style={
              keepScreenOn
                ? {
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                    borderColor: "var(--accent)",
                  }
                : {
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--text-muted)",
                    borderColor: "var(--border-subtle)",
                  }
            }
            className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>Layar Nyala</span>
          </button>

          <ThemeSwitcher />
          </div>
        </div>
        )}
      </div>
    </header>
  );
}

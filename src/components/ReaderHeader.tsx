"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, Home, List } from "lucide-react";
import type { SuratSummary } from "@/lib/equran";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  decreaseFontScale,
  increaseFontScale,
  resetFontScale,
  setViewMode,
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
  const { fontScale, viewMode } = useAppSelector((state) => state.reader);

  return (
    <header
      style={{
        backgroundColor: "var(--bg-page)",
        borderColor: "var(--border-subtle)",
      }}
      className="sticky top-0 z-30 border-b"
    >
      <div className="mx-auto flex max-w-[800px] flex-wrap items-center justify-between gap-2 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            aria-label="Kembali ke Menu Utama"
            title="Menu Utama"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
              borderColor: "var(--border-subtle)",
            }}
            className="inline-flex items-center justify-center rounded-lg border p-1.5 transition hover:opacity-80"
          >
            <Home className="h-3.5 w-3.5" />
          </Link>

          <select
            aria-label="Pilih Surah"
            value={currentSuratNomor}
            onChange={(e) => router.push(`/surat/${e.target.value}`)}
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
              borderColor: "var(--border-subtle)",
            }}
            className="max-w-[160px] rounded-lg border px-2.5 py-1.5 text-xs font-medium focus:outline-none"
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
            className="rounded-lg border px-2.5 py-1.5 text-xs font-medium focus:outline-none"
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

        <div className="flex flex-wrap items-center gap-2">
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
              style={
                viewMode === "book"
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { color: "var(--text-muted)" }
              }
              className="rounded-md p-1.5 transition"
            >
              <BookOpen className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => dispatch(setViewMode("list"))}
              title="Mode Daftar"
              aria-label="Mode Daftar"
              style={
                viewMode === "list"
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { color: "var(--text-muted)" }
              }
              className="rounded-md p-1.5 transition"
            >
              <List className="h-3.5 w-3.5" />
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

          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}

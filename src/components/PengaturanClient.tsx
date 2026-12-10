"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, Lightbulb, List } from "lucide-react";
import { QARI_NAMES, type QariCode } from "@/lib/equran";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  resetFontScale,
  setAyatsPerPage,
  setFontScale,
  setQari,
  setViewMode,
  toggleKeepScreenOn,
  toggleLatin,
  toggleTranslation,
  type FontScale,
} from "@/store/readerSlice";
import ThemeSwitcher from "./ThemeSwitcher";

export default function PengaturanClient() {
  const dispatch = useAppDispatch();
  const { viewMode, fontScale, showLatin, showTranslation, qari, ayatsPerPage, keepScreenOn } =
    useAppSelector((state) => state.reader);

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

      <main className="mx-auto w-full max-w-[800px] px-4 py-8 sm:px-6">
        <h1
          style={{ color: "var(--text-primary)" }}
          className="mb-6 text-2xl font-bold tracking-tight"
        >
          Pengaturan Baca
        </h1>

        <div
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="divide-y rounded-2xl border"
        >
          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
                Tema Tampilan
              </p>
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Pilih tema Light, Warm Paper (Sepia), atau Dark.
              </p>
            </div>
            <ThemeSwitcher />
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
                Mode Tampilan Surat
              </p>
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Mode Buku (slide kiri-kanan) atau Daftar (scroll ke bawah).
              </p>
            </div>
            <div
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
              className="flex items-center rounded-lg border p-1"
            >
              <button
                type="button"
                onClick={() => dispatch(setViewMode("book"))}
                aria-pressed={viewMode === "book"}
                style={
                  viewMode === "book"
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { color: "var(--text-muted)" }
                }
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Buku
              </button>
              <button
                type="button"
                onClick={() => dispatch(setViewMode("list"))}
                aria-pressed={viewMode === "list"}
                style={
                  viewMode === "list"
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { color: "var(--text-muted)" }
                }
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium"
              >
                <List className="h-3.5 w-3.5" />
                Daftar
              </button>
            </div>
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
                Ayat per Halaman (Mode Buku)
              </p>
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Jumlah ayat yang ditampilkan per halaman pada mode buku.
              </p>
            </div>
            <div
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
              className="flex items-center gap-1 rounded-lg border p-1"
            >
              {[5, 10, 15].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => dispatch(setAyatsPerPage(count))}
                  aria-pressed={ayatsPerPage === count}
                  style={
                    ayatsPerPage === count
                      ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                      : { color: "var(--text-muted)" }
                  }
                  className="rounded-md px-3 py-1 text-xs font-semibold"
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
                Ukuran Teks Arab
              </p>
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Sesuaikan kenyamanan ukuran huruf mushaf.
              </p>
            </div>
            <div
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
              className="flex items-center gap-1 rounded-lg border p-1"
            >
              {(["sm", "md", "lg", "xl"] as FontScale[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => dispatch(setFontScale(size))}
                  style={
                    fontScale === size
                      ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                      : { color: "var(--text-muted)" }
                  }
                  className="rounded-md px-2.5 py-1 text-xs font-semibold uppercase"
                >
                  {size}
                </button>
              ))}
              <button
                type="button"
                onClick={() => dispatch(resetFontScale())}
                disabled={fontScale === "md"}
                aria-label="Kembalikan ukuran font default"
                style={{ color: "var(--text-muted)" }}
                className="rounded-md px-2 py-1 text-xs font-medium disabled:opacity-35"
              >
                Default
              </button>
            </div>
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
                Teks Pendamping
              </p>
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Tampilkan atau sembunyikan transliterasi Latin &amp; terjemahan.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => dispatch(toggleLatin())}
                aria-pressed={showLatin}
                style={
                  showLatin
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
                }
                className="rounded-lg px-3 py-1.5 text-xs font-medium"
              >
                Latin
              </button>
              <button
                type="button"
                onClick={() => dispatch(toggleTranslation())}
                aria-pressed={showTranslation}
                style={
                  showTranslation
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
                }
                className="rounded-lg px-3 py-1.5 text-xs font-medium"
              >
                Terjemahan
              </button>
            </div>
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
                Qari Default
              </p>
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Pilih qari untuk pemutar murottal.
              </p>
            </div>
            <select
              aria-label="Pilih Qari Default"
              value={qari}
              onChange={(e) => dispatch(setQari(e.target.value as QariCode))}
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium focus:outline-none"
            >
              {(Object.entries(QARI_NAMES) as [QariCode, string][]).map(([code, name]) => (
                <option
                  key={code}
                  value={code}
                  style={{ backgroundColor: "var(--bg-card)", color: "var(--text-primary)" }}
                >
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
                Layar Tetap Menyala Saat Membaca
              </p>
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Cegah layar HP meredup atau terkunci otomatis saat membaca Al-Qur&apos;an, Mushaf, dan Yasin.
              </p>
            </div>
            <button
              type="button"
              onClick={() => dispatch(toggleKeepScreenOn())}
              aria-pressed={keepScreenOn}
              style={
                keepScreenOn
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
              }
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>{keepScreenOn ? "Aktif" : "Nonaktif"}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

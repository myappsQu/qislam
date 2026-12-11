"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Ayat, QariCode, SuratDetail } from "@/lib/equran";
import { getSurahTajweed } from "@/lib/tajweed-parser";
import { TAHLIL_ITEMS } from "@/data/tahlil";
import { useQuranAudio } from "@/hooks/useQuranAudio";
import { useWakeLock } from "@/hooks/useWakeLock";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  decreaseFontScale,
  increaseFontScale,
  resetFontScale,
  setLastRead,
  setQari,
  toggleBookmark,
  toggleLatin,
  toggleTajweed,
  toggleTranslation,
  type FontScale,
} from "@/store/readerSlice";
import AyahNumberFrame from "./AyahNumberFrame";
import AyatCard from "./AyatCard";
import FloatingAudioPlayer from "./FloatingAudioPlayer";
import TajweedLegend from "./TajweedLegend";
import ThemeSwitcher from "./ThemeSwitcher";

const ARABIC_SIZE_CLASS: Record<FontScale, string> = {
  sm: "text-2xl leading-[2.4]",
  md: "text-3xl leading-[2.5]",
  lg: "text-4xl leading-[2.6]",
  xl: "text-5xl leading-[2.7]",
};

interface YasinTahlilClientProps {
  yasin: SuratDetail;
}

export default function YasinTahlilClient({ yasin }: YasinTahlilClientProps) {
  const dispatch = useAppDispatch();
  const {
    fontScale,
    showLatin,
    showTranslation,
    showTajweed,
    qari,
    keepScreenOn,
    lastRead,
    bookmarks,
  } = useAppSelector((state) => state.reader);

  useWakeLock(keepScreenOn);

  const [activeTab, setActiveTab] = useState<"yasin" | "tahlil">("yasin");
  const [tajweedMap, setTajweedMap] = useState<Record<number, string> | undefined>(undefined);
  const { playingTarget, play, stop } = useQuranAudio(yasin.ayat, qari);

  useEffect(() => {
    if (!showTajweed || activeTab !== "yasin") return;
    const controller = new AbortController();
    getSurahTajweed(yasin.nomor, controller.signal)
      .then((map) => {
        if (!controller.signal.aborted) {
          setTajweedMap(map);
        }
      })
      .catch(() => {
        // Fallback silently to plain EQuran text when offline/unavailable
      });
    return () => controller.abort();
  }, [activeTab, showTajweed, yasin.nomor]);

  const markedAyat =
    lastRead && lastRead.suratNomor === yasin.nomor ? lastRead.ayatNomor : null;

  const bookmarkedAyats = useMemo(
    () =>
      new Set(
        bookmarks
          .filter((b) => b.suratNomor === yasin.nomor)
          .map((b) => b.ayatNomor)
      ),
    [bookmarks, yasin.nomor]
  );

  const handleMarkLastRead = (ayatNomor: number) => {
    if (markedAyat === ayatNomor) {
      dispatch(setLastRead(null));
      return;
    }
    dispatch(
      setLastRead({
        suratNomor: yasin.nomor,
        suratNamaLatin: yasin.namaLatin,
        ayatNomor,
      })
    );
  };

  const handleToggleBookmark = (ayat: Ayat) => {
    dispatch(
      toggleBookmark({
        suratNomor: yasin.nomor,
        suratNamaLatin: yasin.namaLatin,
        ayatNomor: ayat.nomorAyat,
        teksArab: ayat.teksArab,
        teksIndonesia: ayat.teksIndonesia,
      })
    );
  };

  return (
    <div className="min-h-screen">
      <header
        style={{
          backgroundColor: "var(--bg-page)",
          borderColor: "var(--border-subtle)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex max-w-[800px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/"
            style={{ color: "var(--text-primary)" }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Menu Utama</span>
          </Link>

          <div className="flex items-center gap-2">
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

      <main className="mx-auto w-full max-w-[800px] px-4 pt-6 pb-32 sm:px-6 sm:pt-8">
        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="mb-6 rounded-2xl border p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p
                style={{ color: "var(--accent)" }}
                className="text-xs font-semibold uppercase tracking-widest"
              >
                Bacaan Pilihan
              </p>
              <h1
                style={{ color: "var(--text-primary)" }}
                className="mt-1 text-2xl font-bold sm:text-3xl"
              >
                Yasin &amp; Tahlil
              </h1>
              <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
                Surat Yasin ({yasin.jumlahAyat} ayat) dan rangkaian bacaan Tahlil lengkap.
              </p>
            </div>
            <p
              dir="rtl"
              lang="ar"
              style={{ color: "var(--text-primary)" }}
              className="font-arabic text-4xl"
            >
              {yasin.nama}
            </p>
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
          >
            <div
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
              className="inline-flex rounded-xl border p-1"
              role="tablist"
              aria-label="Pilih bacaan"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "yasin"}
                onClick={() => setActiveTab("yasin")}
                style={
                  activeTab === "yasin"
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { color: "var(--text-muted)" }
                }
                className="rounded-lg px-4 py-1.5 text-xs font-semibold transition"
              >
                Surat Yasin
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "tahlil"}
                onClick={() => setActiveTab("tahlil")}
                style={
                  activeTab === "tahlil"
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { color: "var(--text-muted)" }
                }
                className="rounded-lg px-4 py-1.5 text-xs font-semibold transition"
              >
                Bacaan Tahlil
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => dispatch(toggleLatin())}
                style={
                  showLatin
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
                }
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
              >
                Latin
              </button>
              <button
                type="button"
                onClick={() => dispatch(toggleTranslation())}
                style={
                  showTranslation
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
                }
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
              >
                Arti
              </button>
              {activeTab === "yasin" && (
                <button
                  type="button"
                  onClick={() => dispatch(toggleTajweed())}
                  aria-pressed={showTajweed}
                  style={
                    showTajweed
                      ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                      : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
                  }
                  className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
                >
                  Tajwid
                </button>
              )}
            </div>
          </div>
        </section>

        {activeTab === "yasin" ? (
          <>
            {showTajweed && <TajweedLegend />}
            <div
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
              }}
              className="mb-6 rounded-2xl border py-5 text-center"
            >
              <p
                dir="rtl"
                lang="ar"
                style={{ color: "var(--text-primary)" }}
                className="font-arabic text-3xl"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            </div>

            <div
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
              }}
              className="rounded-2xl border px-5 sm:px-8"
            >
              {yasin.ayat.map((ayat, index) => (
                <AyatCard
                  key={ayat.nomorAyat}
                  ayat={ayat}
                  fontScale={fontScale}
                  showLatin={showLatin}
                  showTranslation={showTranslation}
                  showTajweed={showTajweed}
                  tajweedText={tajweedMap?.[ayat.nomorAyat]}
                  isPlaying={playingTarget === ayat.nomorAyat}
                  isMarked={markedAyat === ayat.nomorAyat}
                  isBookmarked={bookmarkedAyats.has(ayat.nomorAyat)}
                  onTogglePlay={() => play(ayat.audio[qari], ayat.nomorAyat, index + 1)}
                  onMarkLastRead={() => handleMarkLastRead(ayat.nomorAyat)}
                  onToggleBookmark={() => handleToggleBookmark(ayat)}
                />
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:opacity-85"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Menu Utama</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  stop();
                  setActiveTab("tahlil");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
              >
                <span>Lanjut ke Tahlil</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-4">
            {TAHLIL_ITEMS.map((item) => (
              <article
                key={item.id}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
                className="rounded-2xl border p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <AyahNumberFrame number={item.id} />
                    <h2
                      style={{ color: "var(--text-primary)" }}
                      className="text-sm font-semibold sm:text-base"
                    >
                      {item.title}
                    </h2>
                  </div>

                  {item.repeat && (
                    <span
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        color: "var(--accent)",
                        borderColor: "var(--border-subtle)",
                      }}
                      className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
                    >
                      Dibaca {item.repeat}
                    </span>
                  )}
                </div>

                <p
                  dir="rtl"
                  lang="ar"
                  style={{ color: "var(--text-primary)" }}
                  className={`font-arabic text-right ${ARABIC_SIZE_CLASS[fontScale]}`}
                >
                  {item.arabic}
                </p>

                {(showLatin || showTranslation) && (
                  <div className="mt-4 space-y-1.5">
                    {showLatin && (
                      <p
                        style={{ color: "var(--accent)" }}
                        className="text-sm font-medium leading-relaxed"
                      >
                        {item.latin}
                      </p>
                    )}
                    {showTranslation && (
                      <p
                        style={{ color: "var(--text-muted)" }}
                        className="text-sm leading-relaxed"
                      >
                        {item.translation}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("yasin");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:opacity-85"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali ke Yasin</span>
              </button>

              <Link
                href="/"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
              >
                <span>Selesai • Menu Utama</span>
              </Link>
            </div>
          </>
        )}
      </main>

      {activeTab === "yasin" && (
        <FloatingAudioPlayer
          suratNamaLatin={yasin.namaLatin}
          ayatList={yasin.ayat}
          qari={qari}
          playingTarget={playingTarget}
          onPlayAyat={(ayat, index) => play(ayat.audio[qari], ayat.nomorAyat, index + 1)}
          onPause={stop}
          onChangeQari={(nextQari: QariCode) => {
            stop();
            dispatch(setQari(nextQari));
          }}
        />
      )}
    </div>
  );
}

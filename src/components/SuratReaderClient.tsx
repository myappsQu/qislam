"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { getTafsirById, type Ayat, type QariCode, type SuratDetail, type SuratSummary } from "@/lib/equran";
import { findPageIndexForAyat, paginateAyats } from "@/lib/pagination";
import { getSurahTajweed } from "@/lib/tajweed-parser";
import { useQuranAudio } from "@/hooks/useQuranAudio";
import { useWakeLock } from "@/hooks/useWakeLock";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setLastRead,
  setQari,
  toggleBookmark,
  toggleLatin,
  toggleTajweed,
  toggleTranslation,
} from "@/store/readerSlice";
import AyatCard from "./AyatCard";
import BookReader from "./BookReader";
import FloatingAudioPlayer from "./FloatingAudioPlayer";
import ReaderHeader from "./ReaderHeader";
import TajweedLegend from "./TajweedLegend";

interface SuratReaderClientProps {
  surat: SuratDetail;
  suratList: SuratSummary[];
}

function parseAyatHash(hash: string): number | null {
  const match = /^#ayat-(\d+)$/.exec(hash.trim());
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isInteger(num) && num >= 1 ? num : null;
}

export default function SuratReaderClient({ surat, suratList }: SuratReaderClientProps) {
  const dispatch = useAppDispatch();
  const {
    viewMode,
    fontScale,
    showLatin,
    showTranslation,
    showTajweed,
    qari,
    ayatsPerPage,
    keepScreenOn,
    lastRead,
    bookmarks,
  } = useAppSelector((state) => state.reader);

  useWakeLock(keepScreenOn);

  const [tajweedMap, setTajweedMap] = useState<Record<number, string> | undefined>(undefined);
  const [showTafsir, setShowTafsir] = useState(false);
  const [tafsirMap, setTafsirMap] = useState<Record<number, string> | undefined>(undefined);

  const pages = useMemo(() => paginateAyats(surat.ayat, ayatsPerPage), [surat.ayat, ayatsPerPage]);
  const [pageIndex, setPageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");
  const [pendingHashAyat, setPendingHashAyat] = useState<number | null>(() =>
    typeof window !== "undefined" ? parseAyatHash(window.location.hash) : null
  );
  const didAutoJumpLastReadRef = useRef(false);

  const bookmarkedAyats = useMemo(
    () =>
      new Set(
        bookmarks
          .filter((b) => b.suratNomor === surat.nomor)
          .map((b) => b.ayatNomor)
      ),
    [bookmarks, surat.nomor]
  );

  const { playingTarget, play, stop } = useQuranAudio(surat.ayat, qari);
  const fullAudioUrl = surat.audioFull?.[qari] ?? "";
  const isPlayingFull = playingTarget === "full";

  const markedAyat =
    lastRead && lastRead.suratNomor === surat.nomor ? lastRead.ayatNomor : null;

  const handlePageChange = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= pages.length || nextIndex === pageIndex) {
        return;
      }
      setSlideDirection(nextIndex > pageIndex ? "right" : "left");
      setPageIndex(nextIndex);
    },
    [pageIndex, pages.length]
  );

  const handleJumpToAyat = useCallback(
    (ayatNomor: number) => {
      if (viewMode === "book") {
        const targetPage = findPageIndexForAyat(pages, ayatNomor);
        handlePageChange(targetPage);
      }
      setTimeout(() => {
        const el = document.getElementById(`ayat-${ayatNomor}`);
        el?.scrollIntoView?.({ behavior: "smooth", block: "start" });
      }, 60);
    },
    [handlePageChange, pages, viewMode]
  );

  useEffect(() => {
    const onHashChange = () => {
      setPendingHashAyat(parseAyatHash(window.location.hash));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const targetAyat =
      pendingHashAyat ??
      (!didAutoJumpLastReadRef.current && markedAyat !== null ? markedAyat : null);

    if (targetAyat === null) return;

    const targetPage =
      viewMode === "book" ? findPageIndexForAyat(pages, targetAyat) : pageIndex;

    const timer = setTimeout(() => {
      if (viewMode === "book" && targetPage !== pageIndex) {
        setSlideDirection(targetPage > pageIndex ? "right" : "left");
        setPageIndex(targetPage);
        return;
      }

      const el = document.getElementById(`ayat-${targetAyat}`);
      el?.scrollIntoView?.({ behavior: "smooth", block: "start" });
      if (pendingHashAyat !== null) {
        setPendingHashAyat(null);
      } else {
        didAutoJumpLastReadRef.current = true;
      }
    }, 30);

    return () => clearTimeout(timer);
  }, [pendingHashAyat, markedAyat, pages, viewMode, ayatsPerPage, pageIndex]);

  useEffect(() => {
    if (!showTajweed) return;
    const controller = new AbortController();
    getSurahTajweed(surat.nomor, controller.signal)
      .then((map) => {
        if (!controller.signal.aborted) {
          setTajweedMap(map);
        }
      })
      .catch(() => {
        // Fallback silently to plain EQuran text when offline/unavailable
      });
    return () => controller.abort();
  }, [showTajweed, surat.nomor]);

  useEffect(() => {
    if (!showTafsir) return;
    const controller = new AbortController();
    getTafsirById(surat.nomor, controller.signal)
      .then((map) => {
        if (!controller.signal.aborted) {
          setTafsirMap(map);
        }
      })
      .catch(() => {
        // Ignore tafsir error when offline
      });
    return () => controller.abort();
  }, [showTafsir, surat.nomor]);

  const handleMarkLastRead = (ayatNomor: number) => {
    if (markedAyat === ayatNomor) {
      dispatch(setLastRead(null));
      return;
    }
    dispatch(
      setLastRead({
        suratNomor: surat.nomor,
        suratNamaLatin: surat.namaLatin,
        ayatNomor,
      })
    );
  };

  const handleToggleBookmark = (ayat: Ayat) => {
    dispatch(
      toggleBookmark({
        suratNomor: surat.nomor,
        suratNamaLatin: surat.namaLatin,
        ayatNomor: ayat.nomorAyat,
        teksArab: ayat.teksArab,
        teksIndonesia: ayat.teksIndonesia,
      })
    );
  };

  return (
    <div className="min-h-screen">
      <ReaderHeader
        suratList={suratList}
        currentSuratNomor={surat.nomor}
        jumlahAyat={surat.jumlahAyat}
        onJumpToAyat={handleJumpToAyat}
      />

      <main className="mx-auto w-full max-w-[800px] px-4 pt-6 pb-32 sm:px-6 sm:pt-8">
        {/* Surah Header with 4% opacity Islamic geometric arabesque pattern */}
        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="relative mb-6 overflow-hidden rounded-2xl border p-6 sm:p-8"
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="arabesque-pattern"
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
            <rect width="100%" height="100%" fill="url(#arabesque-pattern)" />
          </svg>

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div>
              <p
                style={{ color: "var(--accent)" }}
                className="text-xs font-semibold uppercase tracking-widest"
              >
                Surat ke-{surat.nomor} • {surat.tempatTurun}
              </p>
              <h1
                style={{ color: "var(--text-primary)" }}
                className="mt-1 text-2xl font-bold sm:text-3xl"
              >
                {surat.namaLatin}{" "}
                <span style={{ color: "var(--text-muted)" }} className="text-base font-normal">
                  ({surat.arti})
                </span>
              </h1>
              <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
                {surat.jumlahAyat} Ayat
              </p>
            </div>

            <p
              dir="rtl"
              lang="ar"
              style={{ color: "var(--text-primary)" }}
              className="font-arabic text-4xl sm:text-5xl"
            >
              {surat.nama}
            </p>
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="relative mt-5 flex flex-wrap items-center gap-2 border-t pt-4"
          >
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
              Transliterasi Latin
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
              Terjemahan Indonesia
            </button>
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
              Warna Tajwid
            </button>
            <button
              type="button"
              onClick={() => setShowTafsir((prev) => !prev)}
              aria-pressed={showTafsir}
              style={
                showTafsir
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
              }
              className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
            >
              Tafsir Kemenag
            </button>
            {fullAudioUrl && (
              <button
                type="button"
                onClick={() => (isPlayingFull ? stop() : play(fullAudioUrl, "full"))}
                style={
                  isPlayingFull
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { backgroundColor: "var(--bg-surface)", color: "var(--text-primary)" }
                }
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition hover:opacity-85"
              >
                {isPlayingFull ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span>{isPlayingFull ? "Hentikan Surat" : "Putar Surat Penuh"}</span>
              </button>
            )}
          </div>
        </section>

        {surat.nomor !== 1 && surat.nomor !== 9 && (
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
        )}

        {showTajweed && <TajweedLegend />}

        {viewMode === "book" ? (
          <BookReader
            suratNomor={surat.nomor}
            suratNamaLatin={surat.namaLatin}
            pages={pages}
            pageIndex={pageIndex}
            slideDirection={slideDirection}
            ayatsPerPage={ayatsPerPage}
            fontScale={fontScale}
            showLatin={showLatin}
            showTranslation={showTranslation}
            showTajweed={showTajweed}
            tajweedMap={tajweedMap}
            showTafsir={showTafsir}
            tafsirMap={tafsirMap}
            qari={qari}
            playingTarget={playingTarget}
            markedAyat={markedAyat}
            bookmarkedAyats={bookmarkedAyats}
            onPageChange={handlePageChange}
            onPlayAyat={(ayat, globalIdx) => play(ayat.audio[qari], ayat.nomorAyat, globalIdx + 1)}
            onMarkLastRead={handleMarkLastRead}
            onToggleBookmark={handleToggleBookmark}
          />
        ) : (
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border px-5 sm:px-8"
          >
            {surat.ayat.map((ayat, index) => (
              <AyatCard
                key={ayat.nomorAyat}
                ayat={ayat}
                fontScale={fontScale}
                showLatin={showLatin}
                showTranslation={showTranslation}
                showTajweed={showTajweed}
                tajweedText={tajweedMap?.[ayat.nomorAyat]}
                showTafsir={showTafsir}
                tafsirText={tafsirMap?.[ayat.nomorAyat]}
                isPlaying={playingTarget === ayat.nomorAyat}
                isMarked={markedAyat === ayat.nomorAyat}
                isBookmarked={bookmarkedAyats.has(ayat.nomorAyat)}
                onTogglePlay={() => play(ayat.audio[qari], ayat.nomorAyat, index + 1)}
                onMarkLastRead={() => handleMarkLastRead(ayat.nomorAyat)}
                onToggleBookmark={() => handleToggleBookmark(ayat)}
              />
            ))}
          </div>
        )}

        <nav className="mt-6 flex items-center justify-between gap-4">
          {surat.suratSebelumnya ? (
            <Link
              href={`/surat/${surat.suratSebelumnya.nomor}`}
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:opacity-85"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{surat.suratSebelumnya.namaLatin}</span>
            </Link>
          ) : (
            <div />
          )}

          {surat.suratSelanjutnya ? (
            <Link
              href={`/surat/${surat.suratSelanjutnya.nomor}`}
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:opacity-85"
            >
              <span>{surat.suratSelanjutnya.namaLatin}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>

      <FloatingAudioPlayer
        suratNamaLatin={surat.namaLatin}
        ayatList={surat.ayat}
        qari={qari}
        playingTarget={playingTarget}
        onPlayAyat={(ayat, index) => play(ayat.audio[qari], ayat.nomorAyat, index + 1)}
        onPause={stop}
        onChangeQari={(nextQari: QariCode) => {
          stop();
          dispatch(setQari(nextQari));
        }}
      />
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Ayat, QariCode } from "@/lib/equran";
import type { FontScale } from "@/store/readerSlice";
import AyatCard from "./AyatCard";

interface BookReaderProps {
  suratNomor: number;
  suratNamaLatin: string;
  pages: Ayat[][];
  pageIndex: number;
  slideDirection: "left" | "right";
  ayatsPerPage: number;
  fontScale: FontScale;
  showLatin: boolean;
  showTranslation: boolean;
  showTajweed?: boolean;
  tajweedMap?: Record<number, string>;
  showTafsir?: boolean;
  tafsirMap?: Record<number, string>;
  qari: QariCode;
  playingTarget: number | "full" | null;
  markedAyat: number | null;
  bookmarkedAyats?: ReadonlySet<number>;
  onPageChange: (nextIndex: number) => void;
  onPlayAyat: (ayat: Ayat, globalIndex: number) => void;
  onMarkLastRead: (ayatNomor: number) => void;
  onToggleBookmark?: (ayat: Ayat) => void;
}

const SWIPE_THRESHOLD_PX = 45;

export default function BookReader({
  suratNomor,
  suratNamaLatin,
  pages,
  pageIndex,
  slideDirection,
  ayatsPerPage,
  fontScale,
  showLatin,
  showTranslation,
  showTajweed = false,
  tajweedMap,
  showTafsir = false,
  tafsirMap,
  qari,
  playingTarget,
  markedAyat,
  bookmarkedAyats,
  onPageChange,
  onPlayAyat,
  onMarkLastRead,
  onToggleBookmark,
}: BookReaderProps) {
  const touchStartX = useRef<number | null>(null);
  const bookTopRef = useRef<HTMLDivElement | null>(null);
  const safePageIndex = Math.min(pageIndex, Math.max(pages.length - 1, 0));
  const currentPageAyats = pages[safePageIndex] ?? [];

  const changePage = useCallback(
    (nextIndex: number) => {
      onPageChange(nextIndex);
      bookTopRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    },
    [onPageChange]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        changePage(safePageIndex + 1);
      } else if (event.key === "ArrowLeft") {
        changePage(safePageIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [changePage, safePageIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (deltaX < -SWIPE_THRESHOLD_PX) {
      changePage(safePageIndex + 1);
    } else if (deltaX > SWIPE_THRESHOLD_PX) {
      changePage(safePageIndex - 1);
    }
  };

  const pageOffset = safePageIndex * ayatsPerPage;

  return (
    <div className="space-y-4">
      <div
        ref={bookTopRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-subtle)",
        }}
        className="scroll-mt-28 overflow-hidden rounded-2xl border px-5 py-6 sm:px-8"
      >
        <div
          style={{
            borderColor: "var(--border-subtle)",
            color: "var(--text-muted)",
          }}
          className="mb-2 flex items-center justify-between border-b pb-3 text-xs"
        >
          <span style={{ color: "var(--text-primary)" }} className="font-medium">
            QS. {suratNamaLatin}
          </span>
          <span>
            Halaman {safePageIndex + 1} dari {pages.length}
          </span>
        </div>

        <div
          key={`${suratNomor}-${safePageIndex}-${qari}`}
          className={
            slideDirection === "right" ? "animate-slide-from-right" : "animate-slide-from-left"
          }
        >
          {currentPageAyats.map((ayat, idx) => (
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
              isBookmarked={bookmarkedAyats?.has(ayat.nomorAyat) ?? false}
              onTogglePlay={() => onPlayAyat(ayat, pageOffset + idx)}
              onMarkLastRead={() => onMarkLastRead(ayat.nomorAyat)}
              onToggleBookmark={
                onToggleBookmark ? () => onToggleBookmark(ayat) : undefined
              }
            />
          ))}
        </div>
      </div>

      {pages.length > 1 && (
        <div className="flex items-center justify-between gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => changePage(safePageIndex - 1)}
            disabled={safePageIndex === 0}
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-medium transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-3.5"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Sebelumnya</span>
          </button>

          <select
            aria-label="Pilih halaman"
            value={safePageIndex}
            onChange={(e) => changePage(Number(e.target.value))}
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="min-w-0 truncate rounded-xl border px-2 py-2 text-xs font-medium focus:outline-none sm:px-3"
          >
            {pages.map((page, idx) => (
              <option key={idx} value={idx}>
                Hal {idx + 1} (Ayat {page[0]?.nomorAyat}–{page[page.length - 1]?.nomorAyat})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => changePage(safePageIndex + 1)}
            disabled={safePageIndex >= pages.length - 1}
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-medium transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-3.5"
          >
            <span>Berikutnya</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

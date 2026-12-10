"use client";

import { Bookmark, BookmarkCheck, Heart, Pause, Play } from "lucide-react";
import type { Ayat } from "@/lib/equran";
import { parseTajweedText, TAJWEED_RULE_META } from "@/lib/tajweed-parser";
import type { FontScale } from "@/store/readerSlice";
import AyahNumberFrame from "./AyahNumberFrame";

const ARABIC_SIZE_CLASS: Record<FontScale, string> = {
  sm: "text-2xl leading-[2.4]",
  md: "text-3xl leading-[2.5]",
  lg: "text-4xl leading-[2.6]",
  xl: "text-5xl leading-[2.7]",
};

interface AyatCardProps {
  ayat: Ayat;
  fontScale: FontScale;
  showLatin: boolean;
  showTranslation: boolean;
  showTajweed?: boolean;
  tajweedText?: string | null;
  showTafsir?: boolean;
  tafsirText?: string | null;
  isPlaying: boolean;
  isMarked: boolean;
  isBookmarked?: boolean;
  onTogglePlay: () => void;
  onMarkLastRead: () => void;
  onToggleBookmark?: () => void;
}

export default function AyatCard({
  ayat,
  fontScale,
  showLatin,
  showTranslation,
  showTajweed = false,
  tajweedText,
  showTafsir = false,
  tafsirText,
  isPlaying,
  isMarked,
  isBookmarked = false,
  onTogglePlay,
  onMarkLastRead,
  onToggleBookmark,
}: AyatCardProps) {
  const isHighlighted = isPlaying || isBookmarked || isMarked;

  return (
    <article
      id={`ayat-${ayat.nomorAyat}`}
      style={{
        borderColor: "var(--border-subtle)",
        borderLeftColor: isBookmarked || isMarked ? "var(--accent)" : undefined,
        backgroundColor: isHighlighted ? "var(--bg-surface)" : "transparent",
      }}
      className={`scroll-mt-24 border-b py-7 transition-colors last:border-b-0 sm:px-3 ${
        isBookmarked || isMarked ? "border-l-4 pl-3 sm:pl-4 rounded-r-xl" : ""
      } ${isPlaying && !isBookmarked && !isMarked ? "rounded-xl px-3 -mx-3" : ""}`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <AyahNumberFrame number={ayat.nomorAyat} />

        <div className="flex flex-wrap items-center justify-end gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? `Hentikan ayat ${ayat.nomorAyat}` : `Putar ayat ${ayat.nomorAyat}`}
            style={
              isPlaying
                ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                : { color: "var(--text-muted)" }
            }
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition hover:opacity-80 sm:px-2.5 sm:py-1.5 sm:text-xs"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? "Jeda" : "Putar"}</span>
          </button>

          <button
            type="button"
            onClick={onMarkLastRead}
            aria-label={
              isMarked
                ? `Batalkan tanda terakhir dibaca ayat ${ayat.nomorAyat}`
                : `Tandai ayat ${ayat.nomorAyat} sebagai terakhir dibaca`
            }
            aria-pressed={isMarked}
            style={
              isMarked
                ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                : { color: "var(--text-muted)" }
            }
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition hover:opacity-80 sm:px-2.5 sm:py-1.5 sm:text-xs"
          >
            {isMarked ? (
              <BookmarkCheck className="h-3.5 w-3.5" />
            ) : (
              <Bookmark className="h-3.5 w-3.5" />
            )}
            <span>{isMarked ? "Terakhir" : "Tandai"}</span>
          </button>

          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-label={
                isBookmarked
                  ? `Hapus ayat ${ayat.nomorAyat} dari bookmark`
                  : `Simpan ayat ${ayat.nomorAyat} ke bookmark`
              }
              aria-pressed={isBookmarked}
              style={
                isBookmarked
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { color: "var(--text-muted)" }
              }
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition hover:opacity-80 sm:px-2.5 sm:py-1.5 sm:text-xs"
            >
              <Heart
                className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`}
              />
              <span>{isBookmarked ? "Tersimpan" : "Simpan"}</span>
            </button>
          )}
        </div>
      </div>

      <p
        dir="rtl"
        lang="ar"
        style={{ color: "var(--text-primary)" }}
        className={`font-arabic text-right ${ARABIC_SIZE_CLASS[fontScale]}`}
      >
        {showTajweed && tajweedText
          ? parseTajweedText(tajweedText).map((segment, idx) => {
              const meta = segment.ruleCode
                ? TAJWEED_RULE_META[segment.ruleCode]
                : undefined;
              return (
                <span
                  key={idx}
                  title={meta?.label}
                  style={meta ? { color: meta.color } : undefined}
                >
                  {segment.text}
                </span>
              );
            })
          : ayat.teksArab}
      </p>

      {(showLatin || showTranslation) && (
        <div className="mt-5 space-y-2">
          {showLatin && (
            <p
              style={{ color: "var(--accent)" }}
              className="text-sm font-medium leading-relaxed"
            >
              {ayat.teksLatin}
            </p>
          )}
          {showTranslation && (
            <p
              style={{ color: "var(--text-muted)" }}
              className="text-sm leading-relaxed"
            >
              {ayat.teksIndonesia}
            </p>
          )}
          {showTafsir && tafsirText && (
            <div
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
              className="mt-3 rounded-xl border p-3.5"
            >
              <p
                style={{ color: "var(--accent)" }}
                className="mb-1 text-[11px] font-semibold uppercase tracking-wider"
              >
                Tafsir Kemenag RI
              </p>
              <p
                style={{ color: "var(--text-muted)" }}
                className="text-xs leading-relaxed whitespace-pre-line"
              >
                {tafsirText}
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

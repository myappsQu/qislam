"use client";

import { Pause, Play, SkipBack, SkipForward, Volume2, ChevronDown } from "lucide-react";
import { QARI_NAMES, type Ayat, type QariCode } from "@/lib/equran";

interface FloatingAudioPlayerProps {
  suratNamaLatin: string;
  ayatList: Ayat[];
  qari: QariCode;
  playingTarget: number | "full" | null;
  onPlayAyat: (ayat: Ayat, index: number) => void;
  onPause: () => void;
  onChangeQari: (qari: QariCode) => void;
}

export default function FloatingAudioPlayer({
  suratNamaLatin,
  ayatList,
  qari,
  playingTarget,
  onPlayAyat,
  onPause,
  onChangeQari,
}: FloatingAudioPlayerProps) {
  const activeIndex =
    typeof playingTarget === "number"
      ? ayatList.findIndex((a) => a.nomorAyat === playingTarget)
      : 0;
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;
  const currentAyat = ayatList[safeIndex];
  const isPlaying = playingTarget !== null;

  const handleTogglePlay = () => {
    if (isPlaying) {
      onPause();
      return;
    }
    if (currentAyat) {
      onPlayAyat(currentAyat, safeIndex);
    }
  };

  const handlePrev = () => {
    const prevIdx = Math.max(0, safeIndex - 1);
    const target = ayatList[prevIdx];
    if (target) onPlayAyat(target, prevIdx);
  };

  const handleNext = () => {
    const nextIdx = Math.min(ayatList.length - 1, safeIndex + 1);
    const target = ayatList[nextIdx];
    if (target) onPlayAyat(target, nextIdx);
  };

  return (
    <div className="fixed bottom-3 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-[760px] -translate-x-1/2 sm:bottom-4">
      <div
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-subtle)",
          color: "var(--text-primary)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3 py-2 shadow-lg sm:gap-3 sm:px-4 sm:py-2.5"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={safeIndex === 0}
            aria-label="Ayat sebelumnya"
            style={{ color: "var(--text-muted)" }}
            className="rounded-lg p-1.5 transition hover:opacity-80 disabled:opacity-30"
          >
            <SkipBack className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Jeda murottal" : "Putar murottal"}
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full transition hover:opacity-90"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={safeIndex >= ayatList.length - 1}
            aria-label="Ayat berikutnya"
            style={{ color: "var(--text-muted)" }}
            className="rounded-lg p-1.5 transition hover:opacity-80 disabled:opacity-30"
          >
            <SkipForward className="h-4 w-4" />
          </button>

          <div className="ml-1 min-w-0">
            <p className="truncate text-xs font-semibold">
              QS. {suratNamaLatin}
            </p>
            <p style={{ color: "var(--text-muted)" }} className="text-[11px]">
              {playingTarget === "full"
                ? "Memutar surat penuh"
                : `Ayat ${currentAyat?.nomorAyat ?? 1} dari ${ayatList.length}`}
            </p>
          </div>
        </div>

        <label
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
            color: "var(--text-primary)",
          }}
          className="relative flex w-full items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs sm:w-auto"
        >
          <Volume2 className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent)" }} />
          <span className="sr-only">Pilih Qari</span>
          <select
            value={qari}
            onChange={(e) => onChangeQari(e.target.value as QariCode)}
            className="w-full min-w-0 appearance-none bg-transparent pr-5 text-xs font-medium focus:outline-none sm:w-auto"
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
          <ChevronDown
            style={{ color: "var(--text-muted)" }}
            className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
          />
        </label>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Ayat, QariCode } from "@/lib/equran";

export function useQuranAudio(ayatList: Ayat[], qari: QariCode) {
  const [playingTarget, setPlayingTarget] = useState<number | "full" | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startTrackRef = useRef<
    (url: string, target: number | "full", nextAyatIndex?: number) => void
  >(() => {});

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingTarget(null);
  }, []);

  useEffect(() => stop, [qari, stop]);

  const startTrack = useCallback(
    (url: string, target: number | "full", nextAyatIndex?: number) => {
      if (audioRef.current) {
        audioRef.current.pause();
      }

      const audio = new Audio(url);
      audioRef.current = audio;
      setPlayingTarget(target);

      audio.onended = () => {
        if (typeof nextAyatIndex === "number" && nextAyatIndex < ayatList.length) {
          const next = ayatList[nextAyatIndex];
          startTrackRef.current(next.audio[qari], next.nomorAyat, nextAyatIndex + 1);
          return;
        }
        setPlayingTarget(null);
      };

      audio.onerror = () => setPlayingTarget(null);
      void audio.play().catch(() => setPlayingTarget(null));
    },
    [ayatList, qari]
  );

  useEffect(() => {
    startTrackRef.current = startTrack;
  }, [startTrack]);

  const play = useCallback(
    (url: string, target: number | "full", nextAyatIndex?: number) => {
      if (playingTarget === target) {
        stop();
        return;
      }
      startTrack(url, target, nextAyatIndex);
    },
    [playingTarget, startTrack, stop]
  );

  return { playingTarget, play, stop };
}

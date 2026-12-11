"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, Vibrate, Volume2 } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";

const PRESET_DZIKIR = [
  { id: "subhanallah", label: "Subhanallah", arabic: "سُبْحَانَ اللّٰهِ" },
  { id: "alhamdulillah", label: "Alhamdulillah", arabic: "اَلْحَمْدُ لِلّٰهِ" },
  { id: "allahuakbar", label: "Allahu Akbar", arabic: "اَللهُ اَكْبَرُ" },
  { id: "istighfar", label: "Istighfar", arabic: "اَسْتَغْفِرُ اللّٰهَ" },
  { id: "shalawat", label: "Shalawat", arabic: "اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ" },
];

const TARGET_OPTIONS = [33, 99, 100, 0] as const;

export default function TasbihClient() {
  const [selectedId, setSelectedId] = useState(PRESET_DZIKIR[0].id);
  const [target, setTarget] = useState<number>(33);
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [vibrateEnabled, setVibrateEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const selected =
    PRESET_DZIKIR.find((d) => d.id === selectedId) ?? PRESET_DZIKIR[0];

  const triggerVibration = (pattern: number | number[]) => {
    if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") {
      return;
    }
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore vibration errors in restricted browsers
    }
  };

  const playTapTone = (isTargetReached: boolean) => {
    if (typeof window === "undefined") return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = isTargetReached ? 880 : 520;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (isTargetReached ? 0.12 : 0.05));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + (isTargetReached ? 0.12 : 0.05));
    } catch {
      // Ignore Web Audio errors
    }
  };

  const handleToggleVibrate = () => {
    const next = !vibrateEnabled;
    setVibrateEnabled(next);
    if (next) {
      triggerVibration(18);
    } else {
      triggerVibration(0);
    }
  };

  const handleTap = () => {
    const nextCount = target > 0 && count >= target ? 1 : count + 1;
    const reachedTarget = target > 0 && nextCount === target;
    setCount(nextCount);
    setTotalCount((prev) => prev + 1);

    if (vibrateEnabled) {
      triggerVibration(reachedTarget ? [40, 30, 40] : 18);
    }
    if (soundEnabled) {
      playTapTone(reachedTarget);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const percent =
    target > 0 ? Math.min(100, Math.round((count / target) * 100)) : 0;
  const isCompleted = target > 0 && count >= target;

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

      <main className="mx-auto w-full max-w-[800px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6">
          <p
            style={{ color: "var(--accent)" }}
            className="text-xs font-semibold uppercase tracking-widest"
          >
            Dzikir &amp; Hitungan
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Tasbih Digital
          </h1>
        </div>

        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="mb-6 rounded-2xl border p-4 sm:p-6"
        >
          <div className="flex flex-wrap gap-1.5">
            {PRESET_DZIKIR.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setCount(0);
                }}
                style={
                  selectedId === item.id
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : {
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-muted)",
                      }
                }
                className="rounded-xl border px-3 py-1.5 text-xs font-medium transition"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
          >
            <div className="flex items-center gap-1.5">
              <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                Target:
              </span>
              {TARGET_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setTarget(opt);
                    setCount(0);
                  }}
                  style={
                    target === opt
                      ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                      : {
                          backgroundColor: "var(--bg-surface)",
                          color: "var(--text-muted)",
                        }
                  }
                  className="rounded-lg px-2.5 py-1 text-xs font-semibold"
                >
                  {opt === 0 ? "Bebas" : `${opt}x`}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleVibrate}
                aria-pressed={vibrateEnabled}
                style={
                  vibrateEnabled
                    ? { backgroundColor: "var(--bg-surface)", color: "var(--accent)" }
                    : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
                }
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium"
              >
                <Vibrate className="h-3.5 w-3.5" />
                <span>Getar {vibrateEnabled ? "Aktif" : "Mati"}</span>
              </button>

              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                aria-pressed={soundEnabled}
                style={
                  soundEnabled
                    ? { backgroundColor: "var(--bg-surface)", color: "var(--accent)" }
                    : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
                }
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Suara {soundEnabled ? "Aktif" : "Mati"}</span>
              </button>
            </div>
          </div>
        </section>

        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="flex flex-col items-center rounded-2xl border px-6 py-8 text-center"
        >
          <p
            dir="rtl"
            lang="ar"
            style={{ color: "var(--text-primary)" }}
            className="font-arabic text-4xl leading-relaxed"
          >
            {selected.arabic}
          </p>
          <p style={{ color: "var(--accent)" }} className="mt-1 text-sm font-semibold">
            {selected.label}
          </p>

          <button
            type="button"
            onClick={handleTap}
            aria-label="Tambah hitungan tasbih"
            style={{
              backgroundColor: isCompleted ? "var(--accent)" : "var(--bg-surface)",
              borderColor: "var(--accent)",
              color: isCompleted ? "var(--accent-contrast)" : "var(--text-primary)",
            }}
            className="mt-6 flex h-44 w-44 flex-col items-center justify-center rounded-full border-4 transition active:scale-95"
          >
            <span className="text-5xl font-bold tabular-nums">{count}</span>
            <span className="mt-1 text-xs opacity-75">
              {target > 0 ? `dari ${target}` : "Ketuk untuk hitung"}
            </span>
          </button>

          {target > 0 && (
            <div
              style={{ backgroundColor: "var(--bg-surface)" }}
              className="mt-6 h-2 w-full max-w-xs overflow-hidden rounded-full"
            >
              <div
                style={{
                  width: `${percent}%`,
                  backgroundColor: "var(--accent)",
                }}
                className="h-full rounded-full transition-all duration-200"
              />
            </div>
          )}

          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={handleReset}
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-medium transition hover:opacity-85"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
            <span style={{ color: "var(--text-muted)" }} className="text-xs tabular-nums">
              Total sesi: {totalCount}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}

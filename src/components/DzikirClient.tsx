"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, RotateCcw, Sun, Sunset } from "lucide-react";
import { DZIKIR_ITEMS } from "@/data/dzikir";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  decreaseFontScale,
  increaseFontScale,
  resetFontScale,
  toggleLatin,
  toggleTranslation,
  type FontScale,
} from "@/store/readerSlice";
import AyahNumberFrame from "./AyahNumberFrame";
import ThemeSwitcher from "./ThemeSwitcher";

const ARABIC_SIZE_CLASS: Record<FontScale, string> = {
  sm: "text-2xl leading-[2.4]",
  md: "text-3xl leading-[2.5]",
  lg: "text-4xl leading-[2.6]",
  xl: "text-5xl leading-[2.7]",
};

export default function DzikirClient() {
  const dispatch = useAppDispatch();
  const { fontScale, showLatin, showTranslation } = useAppSelector(
    (state) => state.reader
  );

  const [activeTab, setActiveTab] = useState<"pagi" | "petang">("pagi");
  const [counts, setCounts] = useState<Record<number, number>>({});

  const filteredItems = useMemo(
    () =>
      DZIKIR_ITEMS.filter(
        (item) => item.time === activeTab || item.time === "keduanya"
      ),
    [activeTab]
  );

  const handleIncrement = (id: number, target: number) => {
    setCounts((prev) => {
      const current = prev[id] ?? 0;
      if (current >= target) return prev;
      return { ...prev, [id]: current + 1 };
    });
  };

  const handleResetItem = (id: number) => {
    setCounts((prev) => ({ ...prev, [id]: 0 }));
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

      <main className="mx-auto w-full max-w-[800px] px-4 py-6 sm:px-6 sm:py-8">
        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="mb-6 rounded-2xl border p-6"
        >
          <p
            style={{ color: "var(--accent)" }}
            className="text-xs font-semibold uppercase tracking-widest"
          >
            Dzikir Harian
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold sm:text-3xl"
          >
            Dzikir Pagi &amp; Petang
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
            Bacaan dzikir sesuai sunnah lengkap dengan penghitung (tasbih) per bacaan.
          </p>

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
              aria-label="Pilih waktu dzikir"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "pagi"}
                onClick={() => {
                  setActiveTab("pagi");
                  setCounts({});
                }}
                style={
                  activeTab === "pagi"
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { color: "var(--text-muted)" }
                }
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition"
              >
                <Sun className="h-3.5 w-3.5" />
                <span>Dzikir Pagi</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "petang"}
                onClick={() => {
                  setActiveTab("petang");
                  setCounts({});
                }}
                style={
                  activeTab === "petang"
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { color: "var(--text-muted)" }
                }
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition"
              >
                <Sunset className="h-3.5 w-3.5" />
                <span>Dzikir Petang</span>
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
            </div>
          </div>
        </section>

        <div className="space-y-4">
          {filteredItems.map((item, idx) => {
            const count = counts[item.id] ?? 0;
            const isDone = count >= item.targetCount;

            return (
              <article
                key={item.id}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: isDone ? "var(--accent)" : "var(--border-subtle)",
                }}
                className="rounded-2xl border p-5 transition-colors sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <AyahNumberFrame number={idx + 1} />
                    <div>
                      <h2
                        style={{ color: "var(--text-primary)" }}
                        className="text-sm font-semibold sm:text-base"
                      >
                        {item.title}
                      </h2>
                      <p style={{ color: "var(--text-muted)" }} className="text-xs">
                        Dibaca {item.repeatLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleIncrement(item.id, item.targetCount)}
                      style={
                        isDone
                          ? {
                              backgroundColor: "var(--accent)",
                              color: "var(--accent-contrast)",
                            }
                          : {
                              backgroundColor: "var(--bg-surface)",
                              color: "var(--text-primary)",
                              borderColor: "var(--border-subtle)",
                            }
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold tabular-nums transition hover:opacity-85"
                    >
                      {isDone && <Check className="h-3.5 w-3.5" />}
                      <span>
                        {count} / {item.targetCount}
                      </span>
                    </button>

                    {count > 0 && (
                      <button
                        type="button"
                        onClick={() => handleResetItem(item.id)}
                        aria-label={`Reset hitungan ${item.title}`}
                        style={{ color: "var(--text-muted)" }}
                        className="rounded-lg p-1.5 transition hover:opacity-80"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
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

                <p
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--text-muted)",
                  }}
                  className="mt-4 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed"
                >
                  {item.note}
                </p>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}

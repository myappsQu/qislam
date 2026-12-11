"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Lightbulb,
  RotateCcw,
} from "lucide-react";
import { MAULID_DIBA_ITEMS, SHOLAWAT_PILIHAN } from "@/data/sholawat";
import { useWakeLock } from "@/hooks/useWakeLock";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  decreaseFontScale,
  increaseFontScale,
  resetFontScale,
  toggleKeepScreenOn,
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

export default function SholawatClient() {
  const dispatch = useAppDispatch();
  const { fontScale, showLatin, showTranslation, keepScreenOn } = useAppSelector(
    (state) => state.reader
  );

  useWakeLock(keepScreenOn);

  const [activeTab, setActiveTab] = useState<"pilihan" | "diba">("pilihan");
  const [counts, setCounts] = useState<Record<number, number>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1800);
  };

  const incrementCount = (id: number) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(15);
      } catch {
        // Ignore vibration errors
      }
    }
  };

  const resetCount = (id: number) => {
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
        <div className="mx-auto flex max-w-[800px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <Link
            href="/"
            style={{ color: "var(--text-primary)" }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Menu Utama</span>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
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

            <button
              type="button"
              onClick={() => dispatch(toggleKeepScreenOn())}
              aria-pressed={keepScreenOn}
              title="Cegah layar redup otomatis saat membaca"
              style={
                keepScreenOn
                  ? {
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-contrast)",
                      borderColor: "var(--accent)",
                    }
                  : {
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--text-muted)",
                      borderColor: "var(--border-subtle)",
                    }
              }
              className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Layar Nyala</span>
            </button>

            <ThemeSwitcher />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[800px] px-4 py-6 pb-16 sm:px-6 sm:py-8">
        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="mb-5 rounded-2xl border p-5 sm:p-6"
        >
          <p
            style={{ color: "var(--accent)" }}
            className="text-xs font-semibold uppercase tracking-widest"
          >
            Sholawat &amp; Maulid
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight"
          >
            Sholawat &amp; Maulid Diba&apos;
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            Kumpulan sholawat pilihan serta bacaan utama Maulid ad-Diba&apos;i lengkap dengan Arab, Latin, dan terjemahan.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
              className="inline-flex rounded-xl border p-1"
              role="tablist"
              aria-label="Pilih Bacaan Sholawat"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "pilihan"}
                onClick={() => setActiveTab("pilihan")}
                style={
                  activeTab === "pilihan"
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { color: "var(--text-muted)" }
                }
                className="rounded-lg px-3.5 py-1.5 text-xs font-semibold transition"
              >
                Sholawat Pilihan ({SHOLAWAT_PILIHAN.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "diba"}
                onClick={() => setActiveTab("diba")}
                style={
                  activeTab === "diba"
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { color: "var(--text-muted)" }
                }
                className="rounded-lg px-3.5 py-1.5 text-xs font-semibold transition"
              >
                Maulid Diba&apos; ({MAULID_DIBA_ITEMS.length})
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => dispatch(toggleLatin())}
                aria-pressed={showLatin}
                style={
                  showLatin
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : { backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }
                }
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium transition"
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
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium transition"
              >
                Terjemahan
              </button>
            </div>
          </div>
        </section>

        {activeTab === "pilihan" ? (
          <>
            <div className="space-y-4">
              {SHOLAWAT_PILIHAN.map((item) => {
                const count = counts[item.id] ?? 0;
                const key = `pilihan-${item.id}`;
                const isCopied = copiedKey === key;

                return (
                  <article
                    key={item.id}
                    style={{
                      backgroundColor: "var(--bg-card)",
                      borderColor: "var(--border-subtle)",
                    }}
                    className="rounded-2xl border p-5 sm:p-6"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <AyahNumberFrame number={item.id} />
                        <div>
                          <h2
                            style={{ color: "var(--text-primary)" }}
                            className="text-sm font-semibold sm:text-base"
                          >
                            {item.title}
                          </h2>
                          {item.virtue && (
                            <p style={{ color: "var(--text-muted)" }} className="text-xs">
                              {item.virtue}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            key,
                            `${item.title}\n\n${item.arabic}\n\n${item.latin}\n\nArtinya:\n${item.translation}`
                          )
                        }
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-primary)",
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition hover:opacity-85"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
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

                    <div
                      style={{ borderColor: "var(--border-subtle)" }}
                      className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                    >
                      <button
                        type="button"
                        onClick={() => incrementCount(item.id)}
                        style={{
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-contrast)",
                        }}
                        className="rounded-xl px-4 py-1.5 text-xs font-semibold transition active:scale-95"
                      >
                        Hitung Bacaan ({count}x)
                      </button>
                      {count > 0 && (
                        <button
                          type="button"
                          onClick={() => resetCount(item.id)}
                          style={{ color: "var(--text-muted)" }}
                          className="inline-flex items-center gap-1 text-xs font-medium transition hover:opacity-80"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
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
                  setActiveTab("diba");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
              >
                <span>Lanjut ke Maulid Diba&apos;</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-4">
              {MAULID_DIBA_ITEMS.map((section) => {
                const key = `diba-${section.id}`;
                const isCopied = copiedKey === key;
                return (
                  <article
                    key={section.id}
                    style={{
                      backgroundColor: "var(--bg-card)",
                      borderColor: "var(--border-subtle)",
                    }}
                    className="rounded-2xl border p-5 sm:p-6"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <AyahNumberFrame number={section.id} />
                        <div>
                          <h2
                            style={{ color: "var(--text-primary)" }}
                            className="text-sm font-semibold sm:text-base"
                          >
                            {section.title}
                          </h2>
                          {section.subtitle && (
                            <p style={{ color: "var(--text-muted)" }} className="text-xs">
                              {section.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            key,
                            `${section.title}\n\n${section.arabic}\n\n${section.latin}\n\nArtinya:\n${section.translation}`
                          )
                        }
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-primary)",
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition hover:opacity-85"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p
                      dir="rtl"
                      lang="ar"
                      style={{ color: "var(--text-primary)" }}
                      className={`font-arabic whitespace-pre-line text-right ${ARABIC_SIZE_CLASS[fontScale]}`}
                    >
                      {section.arabic}
                    </p>

                    {(showLatin || showTranslation) && (
                      <div className="mt-4 space-y-1.5">
                        {showLatin && (
                          <p
                            style={{ color: "var(--accent)" }}
                            className="whitespace-pre-line text-sm font-medium leading-relaxed"
                          >
                            {section.latin}
                          </p>
                        )}
                        {showTranslation && (
                          <p
                            style={{ color: "var(--text-muted)" }}
                            className="text-sm leading-relaxed"
                          >
                            {section.translation}
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("pilihan");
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
                <span>Kembali ke Sholawat Pilihan</span>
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
    </div>
  );
}

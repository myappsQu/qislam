"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  TUNTUNAN_CATEGORIES,
  TUNTUNAN_ITEMS,
  type TuntunanCategory,
} from "@/data/tuntunan-sholat";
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

export default function TuntunanSholatClient() {
  const dispatch = useAppDispatch();
  const { fontScale, showLatin, showTranslation } = useAppSelector(
    (state) => state.reader
  );

  const [category, setCategory] = useState<"semua" | TuntunanCategory>("semua");

  const filteredItems = useMemo(() => {
    if (category === "semua") return TUNTUNAN_ITEMS;
    return TUNTUNAN_ITEMS.filter((item) => item.category === category);
  }, [category]);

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

          <div className="flex flex-wrap items-center gap-2">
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
            Panduan Ibadah
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold sm:text-3xl"
          >
            Tuntunan Sholat Lengkap
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
            Tata cara wudhu, niat sholat 5 waktu, bacaan gerakan sholat, dan dzikir setelah sholat.
          </p>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
          >
            <div className="flex flex-wrap gap-1.5">
              {TUNTUNAN_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={category === cat.id}
                  style={
                    category === cat.id
                      ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                      : {
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-muted)",
                        }
                  }
                  className="rounded-xl border px-3 py-1.5 text-xs font-medium transition"
                >
                  {cat.label}
                </button>
              ))}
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
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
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
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
              >
                Arti
              </button>
            </div>
          </div>
        </section>

        <div className="space-y-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
              }}
              className="rounded-2xl border p-5 sm:p-6"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <AyahNumberFrame number={item.id} />
                  <div>
                    <p
                      style={{ color: "var(--accent)" }}
                      className="text-[11px] font-semibold uppercase tracking-wider"
                    >
                      {item.categoryLabel}
                    </p>
                    <h2
                      style={{ color: "var(--text-primary)" }}
                      className="text-sm font-semibold sm:text-base"
                    >
                      {item.title}
                    </h2>
                  </div>
                </div>
              </div>

              <p
                style={{
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-muted)",
                }}
                className="mb-4 rounded-xl px-3.5 py-2 text-xs leading-relaxed"
              >
                {item.stepNote}
              </p>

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
      </main>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import {
  TAJWID_CATEGORIES,
  TAJWID_RULES,
  type TajwidCategory,
} from "@/data/tajwid";
import ThemeSwitcher from "./ThemeSwitcher";

export default function TajwidClient() {
  const [category, setCategory] = useState<"semua" | TajwidCategory>("semua");
  const [query, setQuery] = useState("");

  const filteredRules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TAJWID_RULES.filter((rule) => {
      if (category !== "semua" && rule.category !== category) {
        return false;
      }
      if (!q) return true;
      return (
        rule.title.toLowerCase().includes(q) ||
        rule.summary.toLowerCase().includes(q) ||
        rule.letters.toLowerCase().includes(q) ||
        rule.exampleLatin.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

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
            Ilmu Tajwid
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Panduan Tajwid &amp; Idgham
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            Pelajari hukum bacaan Nun Mati, Mim Mati, macam-macam Idgham, Qalqalah, dan Mad beserta contohnya.
          </p>
        </div>

        <div className="mb-6 space-y-3">
          <div className="relative">
            <Search
              style={{ color: "var(--text-muted)" }}
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari hukum tajwid (mis. Idgham, Ikhfa, Qalqalah)..."
              aria-label="Cari hukum tajwid"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TAJWID_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                style={
                  category === cat.id
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : {
                        backgroundColor: "var(--bg-card)",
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
        </div>

        {filteredRules.length === 0 ? (
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-muted)",
            }}
            className="rounded-2xl border p-8 text-center text-sm"
          >
            Tidak ada materi tajwid yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRules.map((rule) => (
              <article
                key={rule.id}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
                className="rounded-2xl border p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p
                      style={{ color: "var(--accent)" }}
                      className="text-[11px] font-semibold uppercase tracking-wider"
                    >
                      {rule.categoryLabel}
                    </p>
                    <h2
                      style={{ color: "var(--text-primary)" }}
                      className="mt-0.5 text-lg font-bold"
                    >
                      {rule.title}
                    </h2>
                  </div>

                  <span
                    dir="rtl"
                    lang="ar"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                    className="font-arabic rounded-xl border px-3 py-1 text-base"
                  >
                    {rule.letters}
                  </span>
                </div>

                <p
                  style={{ color: "var(--text-primary)" }}
                  className="mt-3 text-sm leading-relaxed"
                >
                  {rule.summary}
                </p>

                <p
                  style={{ color: "var(--text-muted)" }}
                  className="mt-1.5 text-xs leading-relaxed"
                >
                  <strong style={{ color: "var(--text-primary)" }}>Cara baca:</strong>{" "}
                  {rule.howToRead}
                </p>

                <div
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                  }}
                  className="mt-4 rounded-xl border p-4"
                >
                  <p
                    dir="rtl"
                    lang="ar"
                    style={{ color: "var(--text-primary)" }}
                    className="font-arabic text-right text-2xl leading-[2.2]"
                  >
                    {rule.exampleArabic}
                  </p>
                  <p
                    style={{ color: "var(--accent)" }}
                    className="mt-2 text-xs font-medium"
                  >
                    {rule.exampleLatin}
                  </p>
                  <p style={{ color: "var(--text-muted)" }} className="mt-0.5 text-[11px]">
                    Contoh: {rule.exampleSource}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

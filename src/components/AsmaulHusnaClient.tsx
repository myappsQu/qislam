"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { ASMAUL_HUSNA } from "@/data/asmaul-husna";
import ThemeSwitcher from "./ThemeSwitcher";

export default function AsmaulHusnaClient() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ASMAUL_HUSNA;
    return ASMAUL_HUSNA.filter(
      (item) =>
        item.latin.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        String(item.id) === q
    );
  }, [query]);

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
            99 Nama Allah
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Asmaul Husna
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            99 nama-nama Allah yang indah beserta bacaan Arab, latin, dan artinya.
          </p>
        </div>

        <div className="relative mb-6">
          <Search
            style={{ color: "var(--text-muted)" }}
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Asmaul Husna (mis. Ar-Rahman, Pengasih, 99)..."
            aria-label="Cari Asmaul Husna"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
              }}
              className="flex items-center justify-between gap-4 rounded-2xl border p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--accent)",
                  }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums"
                >
                  {item.id}
                </span>
                <div className="min-w-0">
                  <h2
                    style={{ color: "var(--text-primary)" }}
                    className="truncate text-sm font-semibold"
                  >
                    {item.latin}
                  </h2>
                  <p style={{ color: "var(--text-muted)" }} className="text-xs">
                    {item.meaning}
                  </p>
                </div>
              </div>

              <p
                dir="rtl"
                lang="ar"
                style={{ color: "var(--text-primary)" }}
                className="font-arabic shrink-0 text-2xl"
              >
                {item.arabic}
              </p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

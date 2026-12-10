"use client";

import { useState } from "react";
import { BookMarked, BookOpen } from "lucide-react";
import type { SuratSummary } from "@/lib/equran";
import MushafClient from "./MushafClient";
import SuratListClient from "./SuratListClient";

interface SuratHubClientProps {
  suratList: SuratSummary[];
}

export default function SuratHubClient({ suratList }: SuratHubClientProps) {
  const [tab, setTab] = useState<"surat" | "halaman">("surat");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Baca Al-Qur&apos;an
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            Pilih tampilan per surat (114 surat) atau per halaman (Mushaf 604 halaman).
          </p>
        </div>

        <div
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="inline-flex rounded-xl border p-1"
          role="tablist"
          aria-label="Mode Al-Qur'an"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "surat"}
            onClick={() => setTab("surat")}
            style={
              tab === "surat"
                ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                : { color: "var(--text-muted)" }
            }
            className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Per Surat (114)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "halaman"}
            onClick={() => setTab("halaman")}
            style={
              tab === "halaman"
                ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                : { color: "var(--text-muted)" }
            }
            className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition"
          >
            <BookMarked className="h-3.5 w-3.5" />
            <span>Per Halaman (604)</span>
          </button>
        </div>
      </div>

      {tab === "surat" ? (
        <SuratListClient suratList={suratList} />
      ) : (
        <MushafClient embedded />
      )}
    </div>
  );
}

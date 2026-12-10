"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Search } from "lucide-react";
import type { SuratSummary } from "@/lib/equran";
import { useAppSelector } from "@/store/hooks";

interface SuratListClientProps {
  suratList: SuratSummary[];
}

export default function SuratListClient({ suratList }: SuratListClientProps) {
  const [query, setQuery] = useState("");
  const [filterTempat, setFilterTempat] = useState<"semua" | "Mekah" | "Madinah">("semua");
  const lastRead = useAppSelector((state) => state.reader.lastRead);

  const filteredSurat = useMemo(() => {
    const q = query.trim().toLowerCase();
    return suratList.filter((surat) => {
      if (filterTempat !== "semua" && surat.tempatTurun !== filterTempat) {
        return false;
      }
      if (!q) return true;
      return (
        surat.namaLatin.toLowerCase().includes(q) ||
        surat.arti.toLowerCase().includes(q) ||
        surat.nama.includes(q) ||
        String(surat.nomor) === q
      );
    });
  }, [suratList, query, filterTempat]);

  return (
    <div className="space-y-5">
      {lastRead && (
        <Link
          href={`/surat/${lastRead.suratNomor}#ayat-${lastRead.ayatNomor}`}
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--accent)",
          }}
          className="flex items-center justify-between gap-4 rounded-xl border p-4 transition hover:opacity-90"
        >
          <div className="flex items-center gap-3">
            <span
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
            >
              <BookOpen className="h-5 w-5" />
            </span>
            <div>
              <p
                style={{ color: "var(--accent)" }}
                className="text-xs font-semibold uppercase tracking-wider"
              >
                Terakhir Dibaca
              </p>
              <p style={{ color: "var(--text-primary)" }} className="font-semibold">
                QS. {lastRead.suratNamaLatin} • Ayat {lastRead.ayatNomor}
              </p>
            </div>
          </div>
          <span style={{ color: "var(--accent)" }} className="text-sm font-medium">
            Lanjutkan →
          </span>
        </Link>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            style={{ color: "var(--text-muted)" }}
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari surat (mis. Al-Mulk, Yasin, 36)..."
            aria-label="Cari surat"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm focus:outline-none"
          />
        </div>

        <div
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="flex items-center gap-1 rounded-xl border p-1"
        >
          {(["semua", "Mekah", "Madinah"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterTempat(tab)}
              style={
                filterTempat === tab
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                  : { color: "var(--text-muted)" }
              }
              className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
            >
              {tab === "semua" ? "Semua (114)" : tab}
            </button>
          ))}
        </div>
      </div>

      {filteredSurat.length === 0 ? (
        <div
          style={{ borderColor: "var(--border-subtle)" }}
          className="rounded-xl border border-dashed p-10 text-center"
        >
          <p style={{ color: "var(--text-muted)" }} className="text-sm">
            Tidak ada surat yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filteredSurat.map((surat) => (
            <Link
              key={surat.nomor}
              href={`/surat/${surat.nomor}`}
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
              }}
              className="group flex items-center justify-between gap-4 rounded-xl border p-4 transition hover:opacity-90"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--text-primary)",
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold"
                >
                  {surat.nomor}
                </div>
                <div className="min-w-0">
                  <h2
                    style={{ color: "var(--text-primary)" }}
                    className="truncate font-semibold"
                  >
                    {surat.namaLatin}
                  </h2>
                  <p style={{ color: "var(--text-muted)" }} className="truncate text-xs">
                    {surat.arti} • {surat.jumlahAyat} ayat
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p
                  dir="rtl"
                  lang="ar"
                  style={{ color: "var(--accent)" }}
                  className="font-arabic text-xl leading-relaxed"
                >
                  {surat.nama}
                </p>
                <span style={{ color: "var(--text-muted)" }} className="text-[11px]">
                  {surat.tempatTurun}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft, Heart, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { removeBookmark } from "@/store/readerSlice";
import ThemeSwitcher from "./ThemeSwitcher";

export default function BookmarkClient() {
  const dispatch = useAppDispatch();
  const bookmarks = useAppSelector((state) => state.reader.bookmarks);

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

      <main className="mx-auto w-full max-w-[800px] px-4 py-8 sm:px-6">
        <div className="mb-6">
          <p
            style={{ color: "var(--accent)" }}
            className="text-xs font-semibold uppercase tracking-widest"
          >
            Ayat Tersimpan
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Bookmark Ayat
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            Kumpulan ayat favorit yang Anda simpan di perangkat ini.
          </p>
        </div>

        {bookmarks.length === 0 ? (
          <section
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border p-8 text-center"
          >
            <Heart style={{ color: "var(--accent)" }} className="mx-auto mb-3 h-9 w-9" />
            <p style={{ color: "var(--text-primary)" }} className="text-sm font-semibold">
              Belum ada ayat yang disimpan
            </p>
            <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
              Tekan tombol Bookmark pada ayat mana saja saat membaca Al-Qur&apos;an.
            </p>
            <Link
              href="/surat"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
              className="mt-4 inline-flex items-center rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90"
            >
              Baca Al-Qur&apos;an
            </Link>
          </section>
        ) : (
          <div className="space-y-4">
            {bookmarks.map((item) => (
              <article
                key={`${item.suratNomor}-${item.ayatNomor}`}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
                className="rounded-2xl border p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <Link
                    href={`/surat/${item.suratNomor}#ayat-${item.ayatNomor}`}
                    style={{ color: "var(--accent)" }}
                    className="text-sm font-semibold hover:underline"
                  >
                    QS. {item.suratNamaLatin} • Ayat {item.ayatNomor} →
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(
                        removeBookmark({
                          suratNomor: item.suratNomor,
                          ayatNomor: item.ayatNomor,
                        })
                      )
                    }
                    aria-label={`Hapus bookmark QS. ${item.suratNamaLatin} ayat ${item.ayatNomor}`}
                    style={{ color: "var(--text-muted)" }}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition hover:opacity-80"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>

                <p
                  dir="rtl"
                  lang="ar"
                  style={{ color: "var(--text-primary)" }}
                  className="font-arabic text-right text-2xl leading-[2.4]"
                >
                  {item.teksArab}
                </p>

                <p
                  style={{ color: "var(--text-muted)" }}
                  className="mt-3 text-sm leading-relaxed"
                >
                  {item.teksIndonesia}
                </p>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

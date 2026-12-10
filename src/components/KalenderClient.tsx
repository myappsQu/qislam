"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { getHijriDateInfo, getUpcomingHijriDays } from "@/lib/hijri";
import ThemeSwitcher from "./ThemeSwitcher";

function subscribeNoop(): () => void {
  return () => {};
}

function getClientDateKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
}

function getServerDateKey(): string {
  return "";
}

export default function KalenderClient() {
  const dateKey = useSyncExternalStore(
    subscribeNoop,
    getClientDateKey,
    getServerDateKey
  );

  const todayInfo = useMemo(() => {
    if (!dateKey) return null;
    const [y, m, d] = dateKey.split("-").map(Number);
    return getHijriDateInfo(new Date(y, m, d));
  }, [dateKey]);

  const upcomingDays = useMemo(() => {
    if (!dateKey) return [];
    const [y, m, d] = dateKey.split("-").map(Number);
    return getUpcomingHijriDays(new Date(y, m, d), 30);
  }, [dateKey]);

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
            Penanggalan Islam
          </p>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Kalender Hijriah &amp; Puasa Sunnah
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            Tanggal Hijriah hari ini (Ummul Qura) beserta jadwal puasa sunnah 30 hari ke depan.
          </p>
        </div>

        {todayInfo && (
          <section
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="mb-6 rounded-2xl border p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  style={{ color: "var(--accent)" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  Hari Ini
                </p>
                <h2
                  style={{ color: "var(--text-primary)" }}
                  className="mt-1 text-2xl font-bold sm:text-3xl"
                >
                  {todayInfo.formatted}
                </h2>
                <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
                  {todayInfo.gregorianFormatted}
                </p>
              </div>
              <CalendarDays
                className="h-8 w-8 shrink-0"
                style={{ color: "var(--accent)" }}
              />
            </div>

            {todayInfo.sunnahNotes.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {todayInfo.sunnahNotes.map((note) => (
                  <span
                    key={note}
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-contrast)",
                    }}
                    className="rounded-lg px-3 py-1 text-xs font-semibold"
                  >
                    {note}
                  </span>
                ))}
              </div>
            )}
          </section>
        )}

        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="overflow-hidden rounded-2xl border"
        >
          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="border-b px-5 py-4"
          >
            <h2 style={{ color: "var(--text-primary)" }} className="text-sm font-bold">
              30 Hari Ke Depan
            </h2>
          </div>

          <div className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
            {upcomingDays.map((row) => (
              <div
                key={row.gregorianDate.toISOString()}
                style={{
                  backgroundColor: row.isToday ? "var(--bg-surface)" : "transparent",
                  borderColor: "var(--border-subtle)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5"
              >
                <div>
                  <p
                    style={{ color: "var(--text-primary)" }}
                    className="text-sm font-semibold"
                  >
                    {row.hijriDay} {row.hijriMonthName}
                    {row.isToday && (
                      <span
                        style={{
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-contrast)",
                        }}
                        className="ml-2 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                      >
                        Hari Ini
                      </span>
                    )}
                  </p>
                  <p style={{ color: "var(--text-muted)" }} className="text-xs">
                    {row.gregorianLabel}
                  </p>
                </div>

                {row.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {row.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--accent)",
                        }}
                        className="rounded-lg border px-2.5 py-1 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import {
  formatGregorianMonthYear,
  getCalendarMonthGrid,
  getHijriDateInfo,
} from "@/lib/hijri";
import ThemeSwitcher from "./ThemeSwitcher";

const WEEKDAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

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

function toDayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function KalenderClient() {
  const dateKey = useSyncExternalStore(
    subscribeNoop,
    getClientDateKey,
    getServerDateKey
  );

  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);

  const today = useMemo(() => {
    if (!dateKey) return null;
    const [y, m, d] = dateKey.split("-").map(Number);
    return new Date(y, m, d);
  }, [dateKey]);

  const viewDate = useMemo(() => {
    if (!today) return null;
    return new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  }, [today, monthOffset]);

  const cells = useMemo(() => {
    if (!today || !viewDate) return [];
    return getCalendarMonthGrid(viewDate.getFullYear(), viewDate.getMonth(), today);
  }, [today, viewDate]);

  const hijriMonthSummary = useMemo(() => {
    const inMonth = cells.filter((c) => c.inCurrentMonth);
    if (inMonth.length === 0) return "";
    const first = inMonth[0].hijri;
    const last = inMonth[inMonth.length - 1].hijri;
    if (first.monthName === last.monthName && first.year === last.year) {
      return `${first.monthName} ${first.year} H`;
    }
    if (first.year === last.year) {
      return `${first.monthName} – ${last.monthName} ${first.year} H`;
    }
    return `${first.monthName} ${first.year} H – ${last.monthName} ${last.year} H`;
  }, [cells]);

  const activeInfo = useMemo(() => {
    const targetKey = selectedDayKey ?? dateKey;
    if (!targetKey) return null;
    const [y, m, d] = targetKey.split("-").map(Number);
    return {
      key: targetKey,
      isToday: targetKey === dateKey,
      info: getHijriDateInfo(new Date(y, m, d)),
    };
  }, [selectedDayKey, dateKey]);

  return (
    <div className="min-h-screen">
      <header
        style={{
          backgroundColor: "var(--bg-page)",
          borderColor: "var(--border-subtle)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex max-w-[800px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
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

      <main className="mx-auto w-full max-w-[800px] px-3 py-3 sm:px-6 sm:py-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1
              style={{ color: "var(--text-primary)" }}
              className="text-lg font-bold tracking-tight sm:text-2xl"
            >
              Kalender Hijriah
            </h1>
            <p style={{ color: "var(--text-muted)" }} className="text-xs">
              Penanggalan Ummul Qura &amp; jadwal puasa sunnah
            </p>
          </div>

          {monthOffset !== 0 && (
            <button
              type="button"
              onClick={() => {
                setMonthOffset(0);
                setSelectedDayKey(null);
              }}
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent)",
              }}
              className="rounded-lg border px-2.5 py-1 text-xs font-semibold transition hover:opacity-85"
            >
              Kembali ke Hari Ini
            </button>
          )}
        </div>

        {activeInfo && (
          <section
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 sm:px-4 sm:py-3"
          >
            <div className="flex items-center gap-2.5">
              <CalendarDays
                className="h-5 w-5 shrink-0"
                style={{ color: "var(--accent)" }}
              />
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    style={{ color: "var(--accent)" }}
                    className="text-[11px] font-semibold uppercase tracking-wider"
                  >
                    {activeInfo.isToday ? "Hari Ini" : "Tanggal Dipilih"}
                  </span>
                  <span style={{ color: "var(--text-muted)" }} className="text-[11px]">
                    •
                  </span>
                  <span
                    style={{ color: "var(--text-muted)" }}
                    className="text-xs"
                  >
                    {activeInfo.info.gregorianFormatted}
                  </span>
                </div>
                <p
                  style={{ color: "var(--text-primary)" }}
                  className="text-sm font-bold sm:text-base"
                >
                  {activeInfo.info.formatted}
                </p>
              </div>
            </div>

            {activeInfo.info.sunnahNotes.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {activeInfo.info.sunnahNotes.map((note) => (
                  <span
                    key={note}
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-contrast)",
                    }}
                    className="rounded-md px-2 py-0.5 text-[11px] font-semibold"
                  >
                    {note}
                  </span>
                ))}
              </div>
            )}
          </section>
        )}

        {viewDate && (
          <section
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="overflow-hidden rounded-2xl border p-3 sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setMonthOffset((m) => m - 1)}
                aria-label="Bulan sebelumnya"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition hover:opacity-80"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="text-center">
                <h2
                  style={{ color: "var(--text-primary)" }}
                  className="text-sm font-bold capitalize sm:text-base"
                >
                  {formatGregorianMonthYear(viewDate.getFullYear(), viewDate.getMonth())}
                </h2>
                <p style={{ color: "var(--accent)" }} className="text-[11px] font-medium">
                  {hijriMonthSummary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMonthOffset((m) => m + 1)}
                aria-label="Bulan berikutnya"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition hover:opacity-80"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-1.5 grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  style={{ color: "var(--text-muted)" }}
                  className="py-1 text-[11px] font-semibold uppercase tracking-wider"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
              {cells.map((cell) => {
                const key = toDayKey(cell.date);
                const isSelected = activeInfo?.key === key;
                const hasSunnah = cell.hijri.sunnahNotes.length > 0;
                const isSpecial =
                  cell.hijri.isAyyamulBidh ||
                  (cell.hijri.monthNumber === 1 &&
                    (cell.hijri.day === 9 || cell.hijri.day === 10)) ||
                  (cell.hijri.monthNumber === 12 && cell.hijri.day === 9);

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedDayKey(key)}
                    aria-label={`${cell.hijri.gregorianFormatted}, ${cell.hijri.formatted}`}
                    style={
                      cell.isToday
                        ? {
                            backgroundColor: "var(--accent)",
                            color: "var(--accent-contrast)",
                            borderColor: "var(--accent)",
                          }
                        : isSelected
                          ? {
                              backgroundColor: "var(--bg-surface)",
                              color: "var(--text-primary)",
                              borderColor: "var(--accent)",
                            }
                          : {
                              backgroundColor: cell.inCurrentMonth
                                ? "var(--bg-surface)"
                                : "transparent",
                              color: "var(--text-primary)",
                              borderColor: "var(--border-subtle)",
                            }
                    }
                    className={`relative flex flex-col items-center justify-center rounded-xl border py-1.5 transition hover:opacity-90 sm:py-2 ${
                      cell.inCurrentMonth ? "" : "opacity-40"
                    }`}
                  >
                    <span className="text-xs font-bold leading-none sm:text-sm">
                      {cell.gregorianDay}
                    </span>
                    <span
                      style={
                        cell.isToday
                          ? { color: "var(--accent-contrast)", opacity: 0.9 }
                          : { color: "var(--text-muted)" }
                      }
                      className="mt-1 text-[10px] leading-none"
                    >
                      {cell.hijri.day}
                      {cell.hijri.day === 1
                        ? ` ${cell.hijri.monthName.slice(0, 3)}`
                        : ""}
                    </span>
                    {hasSunnah && (
                      <span
                        aria-hidden="true"
                        style={{
                          backgroundColor: cell.isToday
                            ? "var(--accent-contrast)"
                            : isSpecial
                              ? "#D97706"
                              : "var(--accent)",
                        }}
                        className="mt-1 h-1 w-1 rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
              className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t pt-2.5 text-[11px]"
            >
              <span className="inline-flex items-center gap-1.5">
                <span
                  style={{ backgroundColor: "var(--accent)" }}
                  className="inline-block h-2 w-2 rounded-sm"
                />
                Hari Ini
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  style={{ backgroundColor: "var(--accent)" }}
                  className="inline-block h-1.5 w-1.5 rounded-full"
                />
                Puasa Senin / Kamis
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  style={{ backgroundColor: "#D97706" }}
                  className="inline-block h-1.5 w-1.5 rounded-full"
                />
                Ayyamul Bidh / Khusus
              </span>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

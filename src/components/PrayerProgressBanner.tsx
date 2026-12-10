"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { getHijriDateInfo } from "@/lib/hijri";
import {
  SHALAT_LOCATION_STORAGE_KEY,
  findTodaySchedule,
  getJadwalSholat,
  getPrayerProgress,
  type ShalatDay,
} from "@/lib/shalat";

function readStoredLocation(): { provinsi: string; kabkota: string } {
  if (typeof window === "undefined") {
    return { provinsi: "DKI Jakarta", kabkota: "Kota Jakarta" };
  }
  try {
    const raw = window.localStorage.getItem(SHALAT_LOCATION_STORAGE_KEY);
    if (!raw) return { provinsi: "DKI Jakarta", kabkota: "Kota Jakarta" };
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (
      typeof parsed.provinsi === "string" &&
      parsed.provinsi.trim() &&
      typeof parsed.kabkota === "string" &&
      parsed.kabkota.trim()
    ) {
      return { provinsi: parsed.provinsi, kabkota: parsed.kabkota };
    }
  } catch {
    // Fallback to default location
  }
  return { provinsi: "DKI Jakarta", kabkota: "Kota Jakarta" };
}

function formatRemaining(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0 && m > 0) return `${h}j ${m}m lagi`;
  if (h > 0) return `${h} jam lagi`;
  return `${m} menit lagi`;
}

interface BannerState {
  todayDay: ShalatDay;
  locationLabel: string;
  now: Date;
}

const emptySubscribe = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

export default function PrayerProgressBanner() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    getClientMounted,
    getServerMounted
  );
  const [banner, setBanner] = useState<BannerState | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const loc = readStoredLocation();
    const current = new Date();

    getJadwalSholat(
      {
        provinsi: loc.provinsi,
        kabkota: loc.kabkota,
        bulan: current.getMonth() + 1,
        tahun: current.getFullYear(),
      },
      controller.signal
    )
      .then((schedule) => {
        if (controller.signal.aborted) return;
        const nowDate = new Date();
        const found = findTodaySchedule(schedule.jadwal, nowDate);
        if (found) {
          setBanner({
            todayDay: found,
            locationLabel: loc.kabkota,
            now: nowDate,
          });
        }
      })
      .catch(() => {
        // Hide silently when offline or unavailable
      });

    const interval = window.setInterval(() => {
      setBanner((prev) => (prev ? { ...prev, now: new Date() } : prev));
    }, 30000);

    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, []);

  const progress = banner ? getPrayerProgress(banner.todayDay, banner.now) : null;
  const hijri = isMounted ? getHijriDateInfo(banner?.now ?? new Date()) : null;

  if (!progress && !hijri) {
    return null;
  }

  return (
    <div
      className={`mb-3 grid gap-2 sm:mb-4 sm:gap-3 ${
        progress && hijri ? "grid-cols-2" : "grid-cols-1"
      }`}
    >
      {progress && banner && (
        <Link
          href="/jadwal-sholat"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="flex min-w-0 flex-col justify-between rounded-2xl border p-2.5 transition hover:opacity-95 sm:p-4"
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex min-w-0 items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" style={{ color: "var(--accent)" }} />
                <span
                  style={{ color: "var(--text-primary)" }}
                  className="truncate text-[11px] font-semibold sm:text-sm"
                >
                  {progress.toLabel} • {progress.toTime}
                </span>
              </div>
              <span
                style={{
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--accent)",
                }}
                className="shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold tabular-nums sm:px-2 sm:text-xs"
              >
                {formatRemaining(progress.remainingMinutes)}
              </span>
            </div>

            <p
              style={{ color: "var(--text-muted)" }}
              className="flex items-center gap-1 truncate text-[10px] sm:text-xs"
            >
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{banner.locationLabel}</span>
            </p>
          </div>

          <div
            role="progressbar"
            aria-valuenow={progress.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progress waktu dari ${progress.fromLabel} ke ${progress.toLabel}`}
            style={{ backgroundColor: "var(--bg-surface)" }}
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full sm:mt-2.5 sm:h-2"
          >
            <div
              style={{
                width: `${progress.percent}%`,
                backgroundColor: "var(--accent)",
              }}
              className="h-full rounded-full transition-all duration-500"
            />
          </div>

          <div
            style={{ color: "var(--text-muted)" }}
            className="mt-1.5 flex items-center justify-between gap-1 text-[10px] tabular-nums sm:mt-2 sm:text-[11px]"
          >
            <span className="truncate">
              <span className="hidden sm:inline">{progress.fromLabel} </span>
              {progress.fromTime}
            </span>
            <span
              style={{ color: "var(--accent)" }}
              className="inline-flex shrink-0 items-center gap-0.5 font-semibold"
            >
              <span>{progress.percent}%</span>
              <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            </span>
            <span className="truncate">
              <span className="hidden sm:inline">{progress.toLabel} </span>
              {progress.toTime}
            </span>
          </div>
        </Link>
      )}

      {hijri && (
        <Link
          href="/kalender"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="flex min-w-0 flex-col justify-between rounded-2xl border p-2.5 transition hover:opacity-95 sm:p-4"
        >
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex min-w-0 items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" style={{ color: "var(--accent)" }} />
              <span
                style={{ color: "var(--text-muted)" }}
                className="truncate text-[11px] font-medium sm:text-xs"
              >
                Tanggal Hijriah
              </span>
            </div>
            {hijri.sunnahNotes[0] && (
              <span
                style={{
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--accent)",
                }}
                className="hidden shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold sm:inline-block"
              >
                {hijri.sunnahNotes[0]}
              </span>
            )}
          </div>

          <div className="mt-1.5 sm:mt-2">
            <p
              style={{ color: "var(--text-primary)" }}
              className="truncate text-xs font-bold sm:text-base"
            >
              {hijri.formatted}
            </p>
            <p
              style={{ color: "var(--text-muted)" }}
              className="mt-0.5 truncate text-[10px] sm:text-xs"
            >
              {hijri.gregorianFormatted}
            </p>
            {hijri.sunnahNotes[0] && (
              <p
                style={{ color: "var(--accent)" }}
                className="mt-1 truncate text-[10px] font-semibold sm:hidden"
              >
                {hijri.sunnahNotes[0]}
              </p>
            )}
          </div>
        </Link>
      )}
    </div>
  );
}

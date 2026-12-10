"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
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

export default function PrayerProgressBanner() {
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

  if (!banner) {
    return null;
  }

  const progress = getPrayerProgress(banner.todayDay, banner.now);
  if (!progress) {
    return null;
  }

  return (
    <Link
      href="/jadwal-sholat"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-subtle)",
      }}
      className="mb-4 block rounded-2xl border p-4 transition hover:opacity-95 sm:px-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
          <span
            style={{ color: "var(--text-primary)" }}
            className="text-xs font-semibold sm:text-sm"
          >
            Menuju {progress.toLabel} • {progress.toTime}
          </span>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <span
            style={{ color: "var(--text-muted)" }}
            className="inline-flex items-center gap-1"
          >
            <MapPin className="h-3 w-3" />
            {banner.locationLabel}
          </span>
          <span
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--accent)",
            }}
            className="rounded-md px-2 py-0.5 font-semibold tabular-nums"
          >
            {formatRemaining(progress.remainingMinutes)}
          </span>
        </div>
      </div>

      <div
        role="progressbar"
        aria-valuenow={progress.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progress waktu dari ${progress.fromLabel} ke ${progress.toLabel}`}
        style={{ backgroundColor: "var(--bg-surface)" }}
        className="mt-3 h-2 w-full overflow-hidden rounded-full"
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
        className="mt-2 flex items-center justify-between text-[11px] tabular-nums"
      >
        <span>
          {progress.fromLabel} {progress.fromTime}
        </span>
        <span
          style={{ color: "var(--accent)" }}
          className="inline-flex items-center gap-1 font-semibold"
        >
          <span>{progress.percent}%</span>
          <ArrowRight className="h-3 w-3" />
        </span>
        <span>
          {progress.toLabel} {progress.toTime}
        </span>
      </div>
    </Link>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  RotateCcw,
} from "lucide-react";
import {
  INDONESIAN_MONTHS,
  PRAYER_TIME_LABELS,
  SHALAT_LOCATION_STORAGE_KEY,
  formatLocalDateISO,
  getJadwalSholat,
  getKabKota,
  getNextPrayer,
  getProvinsi,
  type ShalatSchedule,
} from "@/lib/shalat";
import ThemeSwitcher from "./ThemeSwitcher";

type FailedStep = "provinsi" | "kabkota" | "jadwal" | null;

interface JadwalSholatClientProps {
  initialProvinces?: string[];
  initialCities?: string[];
  initialSchedule?: ShalatSchedule | null;
  initialError?: string | null;
}

interface SavedLocation {
  provinsi?: string;
  kabkota?: string;
}

function readSavedLocation(): SavedLocation {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(SHALAT_LOCATION_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return {};
    return {
      provinsi: typeof parsed.provinsi === "string" ? parsed.provinsi : undefined,
      kabkota: typeof parsed.kabkota === "string" ? parsed.kabkota : undefined,
    };
  } catch {
    return {};
  }
}

const MOBILE_DAYS_PER_PAGE = 5;

function writeSavedLocation(provinsi: string, kabkota: string): void {
  if (typeof window === "undefined" || !provinsi || !kabkota) {
    return;
  }
  try {
    window.localStorage.setItem(
      SHALAT_LOCATION_STORAGE_KEY,
      JSON.stringify({ provinsi, kabkota })
    );
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function subscribeClientClock(callback: () => void): () => void {
  const id = window.setInterval(callback, 30_000);
  return () => window.clearInterval(id);
}

function getClientClockSnapshot(): string {
  const now = new Date();
  const iso = formatLocalDateISO(now);
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${iso}T${hh}:${mm}`;
}

function getServerClockSnapshot(): string | null {
  return null;
}

function isAbortLikeError(err: unknown, signal: AbortSignal): boolean {
  return (
    signal.aborted ||
    (err instanceof DOMException && err.name === "AbortError")
  );
}

function getErrorMessage(err: unknown, fallback: string): string {
  return err instanceof Error && err.message ? err.message : fallback;
}

export default function JadwalSholatClient({
  initialProvinces,
  initialCities,
  initialSchedule,
  initialError,
}: JadwalSholatClientProps) {
  const hasInitialError = initialError !== undefined && initialError !== null;
  const hasInitialSchedule = initialSchedule !== undefined;
  const shouldAutoFetch = !hasInitialSchedule && !hasInitialError;

  const clientClock = useSyncExternalStore(
    subscribeClientClock,
    getClientClockSnapshot,
    getServerClockSnapshot
  );

  const todayISO = clientClock ? clientClock.slice(0, 10) : null;
  const clientYear = todayISO ? Number(todayISO.slice(0, 4)) : null;
  const clientMonth = todayISO ? Number(todayISO.slice(5, 7)) : null;

  const clientNowDate = useMemo(() => {
    if (!clientClock) return null;
    return new Date(
      Number(clientClock.slice(0, 4)),
      Number(clientClock.slice(5, 7)) - 1,
      Number(clientClock.slice(8, 10)),
      Number(clientClock.slice(11, 13)),
      Number(clientClock.slice(14, 16)),
      0,
      0
    );
  }, [clientClock]);

  const [provinces, setProvinces] = useState<string[]>(() => initialProvinces ?? []);
  const [cities, setCities] = useState<string[]>(() => initialCities ?? []);
  const [isLocationOpen, setIsLocationOpen] = useState<boolean>(true);
  const [mobilePage, setMobilePage] = useState(1);
  const [selectedProvinsi, setSelectedProvinsi] = useState<string>(
    () => initialSchedule?.provinsi ?? initialProvinces?.[0] ?? ""
  );
  const [selectedKabKota, setSelectedKabKota] = useState<string>(
    () => initialSchedule?.kabkota ?? initialCities?.[0] ?? ""
  );
  const [selectedBulan, setSelectedBulan] = useState<number | null>(
    () => initialSchedule?.bulan ?? null
  );
  const [selectedTahun, setSelectedTahun] = useState<number | null>(
    () => initialSchedule?.tahun ?? null
  );

  const [schedule, setSchedule] = useState<ShalatSchedule | null>(
    () => initialSchedule ?? null
  );
  const [isLoading, setIsLoading] = useState<boolean>(() => shouldAutoFetch);
  const [loadingMessage, setLoadingMessage] = useState<string>(() =>
    initialProvinces?.length && initialCities?.length
      ? "Memuat jadwal sholat..."
      : "Memuat daftar wilayah..."
  );
  const [error, setError] = useState<string | null>(() => initialError ?? null);
  const [failedStep, setFailedStep] = useState<FailedStep>(() => {
    if (!hasInitialError) return null;
    if (initialProvinces?.length && initialCities?.length) return "jadwal";
    if (initialProvinces?.length) return "kabkota";
    return "provinsi";
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const requestSeqRef = useRef(0);
  const latestBulanRef = useRef<number | null>(initialSchedule?.bulan ?? null);
  const latestTahunRef = useRef<number | null>(initialSchedule?.tahun ?? null);
  const latestProvinsiRef = useRef<string>(
    initialSchedule?.provinsi ?? initialProvinces?.[0] ?? ""
  );
  const latestKabKotaRef = useRef<string>(
    initialSchedule?.kabkota ?? initialCities?.[0] ?? ""
  );

  const activeBulan = selectedBulan ?? clientMonth ?? 1;
  const activeTahun = selectedTahun ?? clientYear ?? 2026;

  const yearOptions = useMemo(() => {
    const baseYear = clientYear ?? initialSchedule?.tahun ?? 2026;
    const years = [baseYear - 1, baseYear, baseYear + 1, baseYear + 2];
    if (!years.includes(activeTahun)) {
      years.push(activeTahun);
      years.sort((a, b) => a - b);
    }
    return years;
  }, [activeTahun, clientYear, initialSchedule?.tahun]);

  const loadScheduleOnly = useCallback(
    async (
      provinsi: string,
      kabkota: string,
      bulan: number,
      tahun: number,
      signal: AbortSignal,
      seq: number
    ) => {
      try {
        const data = await getJadwalSholat(
          { provinsi, kabkota, bulan, tahun },
          signal
        );
        if (signal.aborted || seq !== requestSeqRef.current) {
          return;
        }
        setSchedule(data);
        setError(null);
        setFailedStep(null);
        setIsLoading(false);
      } catch (err) {
        if (isAbortLikeError(err, signal) || seq !== requestSeqRef.current) {
          return;
        }
        setFailedStep("jadwal");
        setError(getErrorMessage(err, "Gagal memuat jadwal sholat."));
        setIsLoading(false);
      }
    },
    []
  );

  const loadCitiesAndSchedule = useCallback(
    async (
      provinsi: string,
      bulan: number,
      tahun: number,
      signal: AbortSignal,
      seq: number,
      preferredKabKota?: string
    ) => {
      let loadedCities: string[];
      try {
        loadedCities = await getKabKota(provinsi, signal);
      } catch (err) {
        if (isAbortLikeError(err, signal) || seq !== requestSeqRef.current) {
          return;
        }
        setFailedStep("kabkota");
        setError(getErrorMessage(err, "Gagal memuat daftar kabupaten/kota."));
        setIsLoading(false);
        return;
      }

      if (signal.aborted || seq !== requestSeqRef.current) {
        return;
      }

      const targetKabKota =
        preferredKabKota && loadedCities.includes(preferredKabKota)
          ? preferredKabKota
          : loadedCities.includes("Kota Jakarta")
            ? "Kota Jakarta"
            : (loadedCities[0] ?? "");

      latestProvinsiRef.current = provinsi;
      latestKabKotaRef.current = targetKabKota;
      setCities(loadedCities);
      setSelectedKabKota(targetKabKota);

      if (!targetKabKota) {
        setFailedStep("kabkota");
        setError("Daftar kabupaten/kota untuk provinsi ini tidak tersedia.");
        setIsLoading(false);
        return;
      }

      writeSavedLocation(provinsi, targetKabKota);
      setLoadingMessage("Memuat jadwal sholat...");

      const targetBulan = latestBulanRef.current ?? bulan;
      const targetTahun = latestTahunRef.current ?? tahun;
      await loadScheduleOnly(
        provinsi,
        targetKabKota,
        targetBulan,
        targetTahun,
        signal,
        seq
      );
    },
    [loadScheduleOnly]
  );

  const runBootstrap = useCallback(
    async (signal: AbortSignal, seq: number, bulan: number, tahun: number) => {
      const saved = readSavedLocation();

      let loadedProvinces: string[];
      if (initialProvinces && initialProvinces.length > 0) {
        loadedProvinces = initialProvinces;
      } else {
        try {
          loadedProvinces = await getProvinsi(signal);
        } catch (err) {
          if (isAbortLikeError(err, signal) || seq !== requestSeqRef.current) {
            return;
          }
          setFailedStep("provinsi");
          setError(getErrorMessage(err, "Gagal memuat daftar provinsi."));
          setIsLoading(false);
          return;
        }
      }

      if (signal.aborted || seq !== requestSeqRef.current) {
        return;
      }

      const targetProvinsi =
        saved.provinsi && loadedProvinces.includes(saved.provinsi)
          ? saved.provinsi
          : loadedProvinces.includes("DKI Jakarta")
            ? "DKI Jakarta"
            : (loadedProvinces[0] ?? "");

      latestProvinsiRef.current = targetProvinsi;
      latestKabKotaRef.current = "";
      setProvinces(loadedProvinces);
      setSelectedProvinsi(targetProvinsi);

      if (!targetProvinsi) {
        setFailedStep("provinsi");
        setError("Daftar provinsi tidak tersedia.");
        setIsLoading(false);
        return;
      }

      const preferredCity =
        saved.provinsi === targetProvinsi ? saved.kabkota : undefined;

      await loadCitiesAndSchedule(
        targetProvinsi,
        bulan,
        tahun,
        signal,
        seq,
        preferredCity
      );

      if (!signal.aborted && seq === requestSeqRef.current && saved.provinsi && saved.kabkota) {
        setIsLocationOpen(false);
      }
    },
    [initialProvinces, loadCitiesAndSchedule]
  );

  useEffect(() => {
    if (!shouldAutoFetch) {
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const seq = ++requestSeqRef.current;

    const now = new Date();
    const initialMonth = latestBulanRef.current ?? now.getMonth() + 1;
    const initialYear = latestTahunRef.current ?? now.getFullYear();

    void runBootstrap(controller.signal, seq, initialMonth, initialYear);

    return () => {
      controller.abort();
    };
  }, [runBootstrap, shouldAutoFetch]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const beginRequest = () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const seq = ++requestSeqRef.current;
    return { controller, seq };
  };

  const handleProvinsiChange = (nextProvinsi: string) => {
    const { controller, seq } = beginRequest();
    latestProvinsiRef.current = nextProvinsi;
    latestKabKotaRef.current = "";
    const targetBulan = latestBulanRef.current ?? activeBulan;
    const targetTahun = latestTahunRef.current ?? activeTahun;

    setError(null);
    setFailedStep(null);
    setSelectedProvinsi(nextProvinsi);
    setSelectedKabKota("");
    setCities([]);
    setSchedule(null);
    setMobilePage(1);
    setIsLoading(true);
    setLoadingMessage("Memuat daftar wilayah...");

    void loadCitiesAndSchedule(
      nextProvinsi,
      targetBulan,
      targetTahun,
      controller.signal,
      seq
    );
  };

  const handleKabKotaChange = (nextKabKota: string) => {
    const { controller, seq } = beginRequest();
    const targetProvinsi = latestProvinsiRef.current || selectedProvinsi;
    latestKabKotaRef.current = nextKabKota;
    const targetBulan = latestBulanRef.current ?? activeBulan;
    const targetTahun = latestTahunRef.current ?? activeTahun;

    setError(null);
    setFailedStep(null);
    setSelectedKabKota(nextKabKota);
    setMobilePage(1);
    setIsLoading(true);
    setLoadingMessage("Memuat jadwal sholat...");
    writeSavedLocation(targetProvinsi, nextKabKota);

    void loadScheduleOnly(
      targetProvinsi,
      nextKabKota,
      targetBulan,
      targetTahun,
      controller.signal,
      seq
    );
  };

  const handleBulanChange = (nextBulan: number) => {
    latestBulanRef.current = nextBulan;
    setSelectedBulan(nextBulan);

    const targetProvinsi = latestProvinsiRef.current || selectedProvinsi;
    const targetKabKota = latestKabKotaRef.current || selectedKabKota;
    const targetTahun = latestTahunRef.current ?? activeTahun;

    if (!targetProvinsi || !targetKabKota) {
      return;
    }

    const { controller, seq } = beginRequest();
    setError(null);
    setFailedStep(null);
    setMobilePage(1);
    setIsLoading(true);
    setLoadingMessage("Memuat jadwal sholat...");

    void loadScheduleOnly(
      targetProvinsi,
      targetKabKota,
      nextBulan,
      targetTahun,
      controller.signal,
      seq
    );
  };

  const handleTahunChange = (nextTahun: number) => {
    latestTahunRef.current = nextTahun;
    setSelectedTahun(nextTahun);

    const targetProvinsi = latestProvinsiRef.current || selectedProvinsi;
    const targetKabKota = latestKabKotaRef.current || selectedKabKota;
    const targetBulan = latestBulanRef.current ?? activeBulan;

    if (!targetProvinsi || !targetKabKota) {
      return;
    }

    const { controller, seq } = beginRequest();
    setError(null);
    setFailedStep(null);
    setMobilePage(1);
    setIsLoading(true);
    setLoadingMessage("Memuat jadwal sholat...");

    void loadScheduleOnly(
      targetProvinsi,
      targetKabKota,
      targetBulan,
      nextTahun,
      controller.signal,
      seq
    );
  };

  const handleRetry = () => {
    const { controller, seq } = beginRequest();
    const targetProvinsi = latestProvinsiRef.current || selectedProvinsi;
    const targetKabKota = latestKabKotaRef.current || selectedKabKota;
    const targetBulan = latestBulanRef.current ?? activeBulan;
    const targetTahun = latestTahunRef.current ?? activeTahun;

    setError(null);
    setIsLoading(true);

    if (failedStep === "jadwal" && targetProvinsi && targetKabKota) {
      setLoadingMessage("Memuat jadwal sholat...");
      void loadScheduleOnly(
        targetProvinsi,
        targetKabKota,
        targetBulan,
        targetTahun,
        controller.signal,
        seq
      );
      return;
    }

    if (failedStep === "kabkota" && targetProvinsi) {
      setLoadingMessage("Memuat daftar wilayah...");
      void loadCitiesAndSchedule(
        targetProvinsi,
        targetBulan,
        targetTahun,
        controller.signal,
        seq
      );
      return;
    }

    setLoadingMessage("Memuat daftar wilayah...");
    void runBootstrap(controller.signal, seq, targetBulan, targetTahun);
  };

  const todayDay = useMemo(() => {
    if (!schedule || !todayISO) return null;
    return schedule.jadwal.find((day) => day.tanggal_lengkap === todayISO) ?? null;
  }, [schedule, todayISO]);

  const activeDay = todayDay ?? schedule?.jadwal[0] ?? null;
  const isToday = Boolean(
    todayISO !== null && activeDay && activeDay.tanggal_lengkap === todayISO
  );

  const nextPrayer = useMemo(() => {
    if (!isToday || !activeDay || !clientNowDate) return null;
    return getNextPrayer(activeDay, clientNowDate);
  }, [activeDay, clientNowDate, isToday]);

  const visibleJadwal = useMemo(() => {
    if (!schedule) return [];
    if (!todayISO) return schedule.jadwal;
    return schedule.jadwal.filter((day) => day.tanggal_lengkap >= todayISO);
  }, [schedule, todayISO]);

  const mobileTotalPages = Math.max(
    1,
    Math.ceil(visibleJadwal.length / MOBILE_DAYS_PER_PAGE)
  );
  const safeMobilePage = Math.min(mobilePage, mobileTotalPages);
  const mobileVisibleJadwal = useMemo(() => {
    const start = (safeMobilePage - 1) * MOBILE_DAYS_PER_PAGE;
    return visibleJadwal.slice(start, start + MOBILE_DAYS_PER_PAGE);
  }, [visibleJadwal, safeMobilePage]);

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
          <div className="flex items-center gap-2">
            <Clock style={{ color: "var(--accent)" }} className="h-5 w-5" />
            <p
              style={{ color: "var(--accent)" }}
              className="text-xs font-semibold uppercase tracking-widest"
            >
              Waktu Ibadah
            </p>
          </div>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Jadwal Sholat
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            Jadwal waktu sholat harian &amp; bulanan sesuai wilayah kabupaten/kota di Indonesia.
          </p>
        </div>

        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="mb-6 rounded-2xl border p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
              <div className="min-w-0">
                <p
                  style={{ color: "var(--text-primary)" }}
                  className="truncate text-sm font-semibold"
                >
                  {selectedKabKota && selectedProvinsi
                    ? `${selectedKabKota}, ${selectedProvinsi}`
                    : "Pilih Lokasi & Periode"}
                </p>
                <p style={{ color: "var(--text-muted)" }} className="text-xs">
                  {INDONESIAN_MONTHS[activeBulan - 1]} {activeTahun}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsLocationOpen((prev) => !prev)}
              aria-expanded={isLocationOpen}
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition hover:opacity-85"
            >
              <span>{isLocationOpen ? "Sembunyikan" : "Ubah Lokasi"}</span>
              {isLocationOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {isLocationOpen && (
            <div
              style={{ borderColor: "var(--border-subtle)" }}
              className="mt-4 grid grid-cols-1 gap-3 border-t pt-4 sm:grid-cols-2"
            >
            <label className="block space-y-1.5">
              <span
                style={{ color: "var(--text-muted)" }}
                className="flex items-center gap-1.5 text-xs font-medium"
              >
                <MapPin className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Provinsi
              </span>
              <select
                aria-label="Pilih Provinsi"
                value={selectedProvinsi}
                disabled={provinces.length === 0}
                onChange={(e) => handleProvinsiChange(e.target.value)}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="w-full rounded-xl border px-3 py-2 text-sm focus:outline-none disabled:opacity-50"
              >
                {provinces.length === 0 ? (
                  <option
                    value=""
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-primary)",
                    }}
                  >
                    Memuat provinsi...
                  </option>
                ) : (
                  provinces.map((prov) => (
                    <option
                      key={prov}
                      value={prov}
                      style={{
                        backgroundColor: "var(--bg-card)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {prov}
                    </option>
                  ))
                )}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span
                style={{ color: "var(--text-muted)" }}
                className="flex items-center gap-1.5 text-xs font-medium"
              >
                <MapPin className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Kabupaten / Kota
              </span>
              <select
                aria-label="Pilih Kabupaten/Kota"
                value={selectedKabKota}
                disabled={cities.length === 0}
                onChange={(e) => handleKabKotaChange(e.target.value)}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="w-full rounded-xl border px-3 py-2 text-sm focus:outline-none disabled:opacity-50"
              >
                {cities.length === 0 ? (
                  <option
                    value=""
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-primary)",
                    }}
                  >
                    Memuat kabupaten/kota...
                  </option>
                ) : (
                  cities.map((city) => (
                    <option
                      key={city}
                      value={city}
                      style={{
                        backgroundColor: "var(--bg-card)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {city}
                    </option>
                  ))
                )}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span
                style={{ color: "var(--text-muted)" }}
                className="flex items-center gap-1.5 text-xs font-medium"
              >
                <Calendar className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Bulan
              </span>
              <select
                aria-label="Pilih Bulan"
                value={activeBulan}
                onChange={(e) => handleBulanChange(Number(e.target.value))}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="w-full rounded-xl border px-3 py-2 text-sm focus:outline-none"
              >
                {INDONESIAN_MONTHS.map((monthName, idx) => (
                  <option
                    key={monthName}
                    value={idx + 1}
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {monthName}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span
                style={{ color: "var(--text-muted)" }}
                className="flex items-center gap-1.5 text-xs font-medium"
              >
                <Calendar className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Tahun
              </span>
              <select
                aria-label="Pilih Tahun"
                value={activeTahun}
                onChange={(e) => handleTahunChange(Number(e.target.value))}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="w-full rounded-xl border px-3 py-2 text-sm focus:outline-none"
              >
                {yearOptions.map((year) => (
                  <option
                    key={year}
                    value={year}
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {year}
                  </option>
                ))}
              </select>
            </label>
            </div>
          )}
        </section>

        {isLoading && (
          <div role="status" aria-live="polite" className="space-y-4">
            <p style={{ color: "var(--text-muted)" }} className="text-sm font-medium">
              {loadingMessage}
            </p>
            <div
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
              }}
              className="animate-pulse rounded-2xl border p-6"
            >
              <div
                style={{ backgroundColor: "var(--bg-surface)" }}
                className="mb-4 h-6 w-56 rounded-md"
              />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((slot) => (
                  <div
                    key={slot}
                    style={{ backgroundColor: "var(--bg-surface)" }}
                    className="h-16 rounded-xl"
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {!isLoading && error && (
          <div
            role="alert"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border p-6 text-center sm:p-8"
          >
            <AlertCircle style={{ color: "var(--accent)" }} className="mx-auto mb-3 h-9 w-9" />
            <h2 style={{ color: "var(--text-primary)" }} className="text-base font-semibold">
              Gagal Memuat Jadwal Sholat
            </h2>
            <p style={{ color: "var(--text-muted)" }} className="mt-1.5 text-sm">
              {error}
            </p>
            <button
              type="button"
              onClick={handleRetry}
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Coba Lagi</span>
            </button>
          </div>
        )}

        {!isLoading && !error && schedule && (
          <div className="space-y-6">
            {activeDay && (
              <section
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: isToday ? "var(--accent)" : "var(--border-subtle)",
                }}
                className="rounded-2xl border p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ color: "var(--accent)" }}
                        className="text-xs font-semibold uppercase tracking-wider"
                      >
                        {schedule.kabkota}, {schedule.provinsi}
                      </span>
                      {isToday && (
                        <span
                          style={{
                            backgroundColor: "var(--bg-surface)",
                            color: "var(--accent)",
                          }}
                          className="rounded-md px-2 py-0.5 text-[11px] font-semibold"
                        >
                          Hari Ini
                        </span>
                      )}
                    </div>
                    <h2
                      style={{ color: "var(--text-primary)" }}
                      className="mt-1 text-lg font-bold sm:text-xl"
                    >
                      {activeDay.hari}, {activeDay.tanggal} {schedule.bulan_nama}{" "}
                      {schedule.tahun}
                    </h2>
                  </div>

                  {isToday && (
                    <div
                      style={
                        nextPrayer
                          ? {
                              backgroundColor: "var(--accent)",
                              color: "var(--accent-contrast)",
                            }
                          : {
                              backgroundColor: "var(--bg-surface)",
                              color: "var(--text-muted)",
                            }
                      }
                      className="rounded-xl px-3 py-1.5 text-xs font-semibold"
                    >
                      {nextPrayer
                        ? `Sholat Berikutnya: ${nextPrayer.label} (${nextPrayer.time})`
                        : "Semua waktu sholat wajib hari ini telah selesai"}
                    </div>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {PRAYER_TIME_LABELS.map((slot) => {
                    const isNext = Boolean(isToday && nextPrayer?.key === slot.key);
                    return (
                      <div
                        key={slot.key}
                        style={
                          isNext
                            ? {
                                backgroundColor: "var(--accent)",
                                borderColor: "var(--accent)",
                                color: "var(--accent-contrast)",
                              }
                            : {
                                backgroundColor: "var(--bg-surface)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--text-primary)",
                              }
                        }
                        className="rounded-xl border px-3.5 py-3 text-center transition"
                      >
                        <p
                          style={isNext ? undefined : { color: "var(--text-muted)" }}
                          className="text-[11px] font-semibold uppercase tracking-wider"
                        >
                          {slot.label}
                        </p>
                        <p className="mt-1 text-lg font-bold tabular-nums">
                          {activeDay[slot.key]}
                        </p>
                      </div>
                    );
                  })}
                </div>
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
                <h2
                  style={{ color: "var(--text-primary)" }}
                  className="text-base font-bold"
                >
                  Jadwal Bulan {schedule.bulan_nama} {schedule.tahun}
                </h2>
                <p style={{ color: "var(--text-muted)" }} className="mt-0.5 text-xs">
                  {schedule.kabkota} • {schedule.provinsi}
                </p>
              </div>

              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-muted)",
                      }}
                      className="border-b"
                    >
                      <th className="px-3 py-2.5 font-semibold">Tgl</th>
                      <th className="px-3 py-2.5 font-semibold">Hari</th>
                      {PRAYER_TIME_LABELS.map((slot) => (
                        <th
                          key={slot.key}
                          className="px-2.5 py-2.5 text-center font-semibold"
                        >
                          {slot.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                    {visibleJadwal.map((day) => {
                      const rowIsToday =
                        todayISO !== null && day.tanggal_lengkap === todayISO;
                      return (
                        <tr
                          key={day.tanggal_lengkap}
                          style={{
                            backgroundColor: rowIsToday
                              ? "var(--bg-surface)"
                              : "transparent",
                            borderColor: "var(--border-subtle)",
                            color: "var(--text-primary)",
                          }}
                          className={rowIsToday ? "font-semibold" : undefined}
                        >
                          <td className="px-3 py-2.5 tabular-nums">
                            <span className="inline-flex items-center gap-1.5">
                              {day.tanggal}
                              {rowIsToday && (
                                <span
                                  style={{
                                    backgroundColor: "var(--accent)",
                                    color: "var(--accent-contrast)",
                                  }}
                                  className="rounded px-1.5 py-0.5 text-[10px] font-semibold"
                                >
                                  Hari Ini
                                </span>
                              )}
                            </span>
                          </td>
                          <td
                            style={{
                              color: rowIsToday
                                ? "var(--accent)"
                                : "var(--text-muted)",
                            }}
                            className="px-3 py-2.5"
                          >
                            {day.hari}
                          </td>
                          {PRAYER_TIME_LABELS.map((slot) => (
                            <td
                              key={slot.key}
                              className="px-2.5 py-2.5 text-center tabular-nums"
                            >
                              {day[slot.key]}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div
                className="divide-y sm:hidden"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                {mobileVisibleJadwal.map((day) => {
                  const cardIsToday =
                    todayISO !== null && day.tanggal_lengkap === todayISO;
                  return (
                    <div
                      key={day.tanggal_lengkap}
                      style={{
                        backgroundColor: cardIsToday
                          ? "var(--bg-surface)"
                          : "transparent",
                        borderColor: "var(--border-subtle)",
                      }}
                      className="p-3"
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <p
                          style={{ color: "var(--text-primary)" }}
                          className="text-xs font-semibold"
                        >
                          {day.hari}, {day.tanggal} {schedule.bulan_nama}
                        </p>
                        {cardIsToday && (
                          <span
                            style={{
                              backgroundColor: "var(--accent)",
                              color: "var(--accent-contrast)",
                            }}
                            className="rounded-md px-2 py-0.5 text-[10px] font-semibold"
                          >
                            Hari Ini
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 text-center text-xs">
                        {PRAYER_TIME_LABELS.map((slot) => (
                          <div
                            key={slot.key}
                            style={{
                              backgroundColor: "var(--bg-page)",
                              borderColor: "var(--border-subtle)",
                            }}
                            className="rounded-lg border px-1 py-1"
                          >
                            <p
                              style={{ color: "var(--text-muted)" }}
                              className="text-[10px]"
                            >
                              {slot.label}
                            </p>
                            <p
                              style={{ color: "var(--text-primary)" }}
                              className="mt-0.5 text-[11px] font-semibold tabular-nums"
                            >
                              {day[slot.key]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {mobileTotalPages > 1 && (
                  <div className="flex items-center justify-between gap-2 p-3">
                    <button
                      type="button"
                      onClick={() => setMobilePage((p) => Math.max(1, p - 1))}
                      disabled={safeMobilePage <= 1}
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                      className="rounded-lg border px-3 py-1.5 text-xs font-medium disabled:opacity-40"
                    >
                      ← Sebelumnya
                    </button>
                    <span
                      style={{ color: "var(--text-muted)" }}
                      className="text-xs font-medium"
                    >
                      Hal {safeMobilePage} / {mobileTotalPages}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setMobilePage((p) => Math.min(mobileTotalPages, p + 1))
                      }
                      disabled={safeMobilePage >= mobileTotalPages}
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                      className="rounded-lg border px-3 py-1.5 text-xs font-medium disabled:opacity-40"
                    >
                      Berikutnya →
                    </button>
                  </div>
                )}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Compass,
  LocateFixed,
  MapPin,
  RefreshCw,
  Search,
} from "lucide-react";
import {
  INDONESIAN_CITY_PRESETS,
  computeCompassRotation,
  formatCardinalDirection,
  getQiblaDirection,
  mapGeolocationError,
  normalizeDegrees,
  parseCoordinatesInput,
  type CityPreset,
  type QiblaData,
} from "@/lib/qiblat";
import ThemeSwitcher from "./ThemeSwitcher";

export interface KiblatClientProps {
  initialCoords?: { latitude: number; longitude: number } | null;
  initialQibla?: QiblaData | null;
  initialLocationError?: string | null;
  initialApiError?: string | null;
}

interface WebkitDeviceOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface DeviceOrientationConstructorWithPermission {
  requestPermission?: () => Promise<"granted" | "denied">;
}

const UNSUPPORTED_GEOLOCATION_MESSAGE =
  "Perangkat atau browser Anda tidak mendukung layanan lokasi (Geolocation). Silakan pilih kota atau masukkan koordinat secara manual.";

const DEGREE_TICKS = Array.from({ length: 24 }, (_, idx) => idx * 15);

const subscribeNoop = () => () => {};

function getClientGeolocationSupported(): boolean {
  return typeof navigator !== "undefined" && Boolean(navigator.geolocation);
}

function getServerGeolocationSupported(): boolean {
  return true;
}

function getClientRequiresIosMotionPermission(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.DeviceOrientationEvent !== "undefined" &&
    typeof (
      window.DeviceOrientationEvent as unknown as DeviceOrientationConstructorWithPermission
    ).requestPermission === "function"
  );
}

function getServerRequiresIosMotionPermission(): boolean {
  return false;
}

export default function KiblatClient({
  initialCoords = null,
  initialQibla = null,
  initialLocationError = null,
  initialApiError = null,
}: KiblatClientProps) {
  const resolvedInitialCoords =
    initialCoords ??
    (initialQibla
      ? { latitude: initialQibla.latitude, longitude: initialQibla.longitude }
      : null);

  const hasInitialState = Boolean(
    resolvedInitialCoords || initialQibla || initialLocationError || initialApiError
  );

  const geoSupported = useSyncExternalStore(
    subscribeNoop,
    getClientGeolocationSupported,
    getServerGeolocationSupported
  );

  const requiresIosMotionPermission = useSyncExternalStore(
    subscribeNoop,
    getClientRequiresIosMotionPermission,
    getServerRequiresIosMotionPermission
  );

  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(
    resolvedInitialCoords
  );
  const [qibla, setQibla] = useState<QiblaData | null>(initialQibla);
  const [isDetectingLocation, setIsDetectingLocation] = useState<boolean>(
    () => !hasInitialState
  );
  const [isLoadingQibla, setIsLoadingQibla] = useState<boolean>(() =>
    Boolean(resolvedInitialCoords && !initialQibla && !initialApiError)
  );
  const [locationError, setLocationError] = useState<string | null>(initialLocationError);
  const [apiError, setApiError] = useState<string | null>(initialApiError);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [latInput, setLatInput] = useState<string>(() =>
    resolvedInitialCoords ? String(resolvedInitialCoords.latitude) : ""
  );
  const [lngInput, setLngInput] = useState<string>(() =>
    resolvedInitialCoords ? String(resolvedInitialCoords.longitude) : ""
  );
  const [fetchTrigger, setFetchTrigger] = useState<number>(0);

  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [iosSensorGranted, setIosSensorGranted] = useState(false);
  const [cityQuery, setCityQuery] = useState("");

  const hasInitialStateRef = useRef(hasInitialState);
  const skipInitialFetchRef = useRef(Boolean(initialQibla || initialApiError));
  const geoSeqRef = useRef(0);
  const requestSeqRef = useRef(0);
  const receivedAbsoluteRef = useRef(false);

  const requestGeolocation = (seq: number) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setIsDetectingLocation(false);
      setLocationError(UNSUPPORTED_GEOLOCATION_MESSAGE);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (seq !== geoSeqRef.current) return;
        const { latitude, longitude } = position.coords;
        setIsDetectingLocation(false);
        setLocationError(null);
        setValidationError(null);
        setApiError(null);
        setQibla(null);
        setIsLoadingQibla(true);
        setLatInput(String(latitude));
        setLngInput(String(longitude));
        setCoords({ latitude, longitude });
        setFetchTrigger((n) => n + 1);
      },
      (err) => {
        if (seq !== geoSeqRef.current) return;
        setIsDetectingLocation(false);
        setLocationError(mapGeolocationError(err.code));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  useEffect(() => {
    if (hasInitialStateRef.current) {
      return;
    }
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      return;
    }

    const seq = ++geoSeqRef.current;
    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (seq !== geoSeqRef.current) return;
        const { latitude, longitude } = position.coords;
        setIsDetectingLocation(false);
        setLocationError(null);
        setValidationError(null);
        setApiError(null);
        setQibla(null);
        setIsLoadingQibla(true);
        setLatInput(String(latitude));
        setLngInput(String(longitude));
        setCoords({ latitude, longitude });
        setFetchTrigger((n) => n + 1);
      },
      (err) => {
        if (seq !== geoSeqRef.current) return;
        setIsDetectingLocation(false);
        setLocationError(mapGeolocationError(err.code));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }, []);

  useEffect(() => {
    if (!coords) {
      return;
    }

    if (skipInitialFetchRef.current) {
      skipInitialFetchRef.current = false;
      return;
    }

    const controller = new AbortController();
    const seq = ++requestSeqRef.current;

    getQiblaDirection(coords.latitude, coords.longitude, controller.signal)
      .then((data) => {
        if (controller.signal.aborted || seq !== requestSeqRef.current) return;
        setQibla(data);
        setApiError(null);
        setIsLoadingQibla(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted || seq !== requestSeqRef.current) return;
        if (err instanceof Error && err.name === "AbortError") return;
        setApiError(
          err instanceof Error
            ? err.message
            : "Gagal memuat arah kiblat dari server. Silakan coba lagi."
        );
        setIsLoadingQibla(false);
      });

    return () => {
      controller.abort();
    };
  }, [coords, fetchTrigger]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const handleAbsoluteOrientation = (event: Event) => {
      const orientationEvent = event as WebkitDeviceOrientationEvent;
      if (
        typeof orientationEvent.webkitCompassHeading === "number" &&
        Number.isFinite(orientationEvent.webkitCompassHeading)
      ) {
        receivedAbsoluteRef.current = true;
        setDeviceHeading(normalizeDegrees(orientationEvent.webkitCompassHeading));
        return;
      }

      if (
        typeof orientationEvent.alpha === "number" &&
        Number.isFinite(orientationEvent.alpha)
      ) {
        receivedAbsoluteRef.current = true;
        setDeviceHeading(normalizeDegrees(360 - orientationEvent.alpha));
      }
    };

    const handleOrientation = (event: Event) => {
      const orientationEvent = event as WebkitDeviceOrientationEvent;
      if (
        typeof orientationEvent.webkitCompassHeading === "number" &&
        Number.isFinite(orientationEvent.webkitCompassHeading)
      ) {
        setDeviceHeading(normalizeDegrees(orientationEvent.webkitCompassHeading));
        return;
      }

      if (
        !receivedAbsoluteRef.current &&
        orientationEvent.absolute === true &&
        typeof orientationEvent.alpha === "number" &&
        Number.isFinite(orientationEvent.alpha)
      ) {
        setDeviceHeading(normalizeDegrees(360 - orientationEvent.alpha));
      }
    };

    const attachListeners = () => {
      window.addEventListener("deviceorientationabsolute", handleAbsoluteOrientation);
      window.addEventListener("deviceorientation", handleOrientation);
    };

    const orientationCtor = window.DeviceOrientationEvent as unknown as
      | DeviceOrientationConstructorWithPermission
      | undefined;

    if (orientationCtor && typeof orientationCtor.requestPermission === "function") {
      let inFlight = false;
      let granted = false;

      const handleGesture = () => {
        if (granted || inFlight) return;
        inFlight = true;
        try {
          const maybePromise = orientationCtor.requestPermission?.();
          if (maybePromise && typeof maybePromise.then === "function") {
            void maybePromise
              .then((res) => {
                inFlight = false;
                if (res === "granted") {
                  granted = true;
                  setIosSensorGranted(true);
                  attachListeners();
                  document.removeEventListener("click", handleGesture, true);
                  document.removeEventListener("touchend", handleGesture, true);
                }
              })
              .catch(() => {
                inFlight = false;
              });
          } else {
            inFlight = false;
          }
        } catch {
          inFlight = false;
        }
      };

      document.addEventListener("click", handleGesture, { capture: true, passive: true });
      document.addEventListener("touchend", handleGesture, { capture: true, passive: true });
      return () => {
        document.removeEventListener("click", handleGesture, true);
        document.removeEventListener("touchend", handleGesture, true);
        window.removeEventListener("deviceorientationabsolute", handleAbsoluteOrientation);
        window.removeEventListener("deviceorientation", handleOrientation);
      };
    }

    attachListeners();

    return () => {
      window.removeEventListener("deviceorientationabsolute", handleAbsoluteOrientation);
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, []);

  const applyCoordinates = (latitude: number, longitude: number) => {
    geoSeqRef.current += 1;
    skipInitialFetchRef.current = false;
    setIsDetectingLocation(false);
    setLocationError(null);
    setValidationError(null);
    setApiError(null);
    setQibla(null);
    setIsLoadingQibla(true);
    setLatInput(String(latitude));
    setLngInput(String(longitude));
    setCoords({ latitude, longitude });
    setFetchTrigger((n) => n + 1);
  };

  const handleDetectLocation = () => {
    geoSeqRef.current += 1;
    const seq = geoSeqRef.current;
    skipInitialFetchRef.current = false;
    setLocationError(null);
    setValidationError(null);
    setApiError(null);
    setIsDetectingLocation(true);
    requestGeolocation(seq);
  };

  const handleSelectPreset = (preset: CityPreset) => {
    applyCoordinates(preset.latitude, preset.longitude);
  };

  const handleManualSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = parseCoordinatesInput(latInput, lngInput);
    if (!parsed) {
      setValidationError(
        "Masukkan koordinat latitude (-90 sampai 90) dan longitude (-180 sampai 180) yang valid."
      );
      return;
    }

    applyCoordinates(parsed.latitude, parsed.longitude);
  };

  const handleRetryApi = () => {
    if (!coords) {
      handleDetectLocation();
      return;
    }
    skipInitialFetchRef.current = false;
    setApiError(null);
    setQibla(null);
    setIsLoadingQibla(true);
    setFetchTrigger((n) => n + 1);
  };

  const effectiveIsDetectingLocation = isDetectingLocation && geoSupported;
  const effectiveLocationError =
    locationError ??
    (!geoSupported && !coords && !qibla && !initialApiError
      ? UNSUPPORTED_GEOLOCATION_MESSAGE
      : null);

  const activePreset = coords
    ? INDONESIAN_CITY_PRESETS.find(
        (preset) =>
          Math.abs(preset.latitude - coords.latitude) < 0.0001 &&
          Math.abs(preset.longitude - coords.longitude) < 0.0001
      ) ?? null
    : null;

  const compassRotation = qibla
    ? computeCompassRotation(qibla.direction, deviceHeading)
    : 0;
  const dialRotation =
    deviceHeading !== null ? normalizeDegrees(360 - deviceHeading) : 0;

  const filteredCities = INDONESIAN_CITY_PRESETS.filter((preset) =>
    cityQuery.trim()
      ? preset.name.toLowerCase().includes(cityQuery.trim().toLowerCase())
      : true
  );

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

      <main className="mx-auto w-full max-w-[800px] space-y-6 px-4 py-8 sm:px-6">
        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="rounded-2xl border p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p
                style={{ color: "var(--accent)" }}
                className="text-xs font-semibold uppercase tracking-widest"
              >
                Penunjuk Arah
              </p>
              <h1
                style={{ color: "var(--text-primary)" }}
                className="mt-1 text-2xl font-bold tracking-tight"
              >
                Arah Kiblat
              </h1>
              <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
                Tentukan arah Ka&apos;bah dari lokasi GPS perangkat Anda, kota pilihan, atau
                koordinat manual.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDetectLocation}
              disabled={effectiveIsDetectingLocation}
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90 disabled:opacity-60"
            >
              <LocateFixed className="h-4 w-4" />
              <span>Deteksi Lokasi Saya</span>
            </button>
          </div>

          {effectiveIsDetectingLocation && (
            <div
              role="status"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="mt-4 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium"
            >
              <Compass
                style={{ color: "var(--accent)" }}
                className="h-4 w-4 shrink-0 animate-spin"
              />
              <span>Mendeteksi lokasi perangkat...</span>
            </div>
          )}

          {effectiveLocationError && (
            <div
              role="alert"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed"
            >
              <AlertCircle
                style={{ color: "var(--accent)" }}
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{effectiveLocationError}</span>
            </div>
          )}
        </section>

        {isLoadingQibla && (
          <section
            role="status"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border p-8 text-center"
          >
            <Compass
              style={{ color: "var(--accent)" }}
              className="mx-auto h-10 w-10 animate-spin"
            />
            <p style={{ color: "var(--text-primary)" }} className="mt-3 text-sm font-semibold">
              Menghitung arah kiblat...
            </p>
            <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
              Mengambil data sudut kiblat untuk koordinat terpilih.
            </p>
          </section>
        )}

        {!isLoadingQibla && apiError && (
          <section
            role="alert"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border p-6 text-center"
          >
            <AlertCircle
              style={{ color: "var(--accent)" }}
              className="mx-auto h-9 w-9"
            />
            <h2
              style={{ color: "var(--text-primary)" }}
              className="mt-3 text-base font-bold"
            >
              Gagal Memuat Arah Kiblat
            </h2>
            <p style={{ color: "var(--text-muted)" }} className="mt-1.5 text-sm">
              {apiError}
            </p>
            <button
              type="button"
              onClick={handleRetryApi}
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Coba Lagi</span>
            </button>
          </section>
        )}

        {!isLoadingQibla && !apiError && qibla && (
          <section
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border p-6"
          >
            <div className="flex flex-col items-center">
              <div
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
                className="flex items-center justify-center rounded-full border p-4"
              >
                <svg
                  role="img"
                  aria-label={`Kompas arah kiblat menunjukkan ${qibla.direction.toFixed(2)} derajat ${formatCardinalDirection(qibla.direction)} dari Utara`}
                  viewBox="0 0 260 260"
                  width="260"
                  height="260"
                  className="h-64 w-64 shrink-0 sm:h-72 sm:w-72"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="116"
                    fill="var(--bg-card)"
                    stroke="var(--border-subtle)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="96"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />

                  {deviceHeading !== null && (
                    <polygon
                      points="130,3 124,13 136,13"
                      fill="var(--text-primary)"
                      opacity="0.7"
                    />
                  )}

                  <g
                    style={{
                      transform: `rotate(${dialRotation}deg)`,
                      transformOrigin: "130px 130px",
                      transition: "transform 150ms ease-out",
                    }}
                  >
                    {DEGREE_TICKS.map((angle) => {
                      const isMajor = angle % 90 === 0;
                      const isMid = angle % 45 === 0;
                      return (
                        <line
                          key={angle}
                          x1="130"
                          y1={isMajor ? "16" : isMid ? "19" : "22"}
                          x2="130"
                          y2="28"
                          stroke={isMajor ? "var(--text-primary)" : "var(--text-muted)"}
                          strokeWidth={isMajor ? "2" : "1"}
                          strokeOpacity={isMajor ? 0.85 : 0.4}
                          transform={`rotate(${angle} 130 130)`}
                        />
                      );
                    })}

                    <text
                      x="130"
                      y="46"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="13"
                      fontWeight="700"
                    >
                      U (0°)
                    </text>
                    <text
                      x="212"
                      y="135"
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="13"
                      fontWeight="600"
                    >
                      T
                    </text>
                    <text
                      x="130"
                      y="222"
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="13"
                      fontWeight="600"
                    >
                      S
                    </text>
                    <text
                      x="48"
                      y="135"
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="13"
                      fontWeight="600"
                    >
                      B
                    </text>
                  </g>

                  <g
                    style={{
                      transform: `rotate(${compassRotation}deg)`,
                      transformOrigin: "130px 130px",
                      transition: "transform 150ms ease-out",
                    }}
                  >
                    <line
                      x1="130"
                      y1="130"
                      x2="130"
                      y2="52"
                      stroke="#0D9488"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <polygon points="130,28 119,54 141,54" fill="#0D9488" />
                    <line
                      x1="130"
                      y1="130"
                      x2="130"
                      y2="178"
                      stroke="var(--text-muted)"
                      strokeOpacity="0.4"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Ka'bah emblem on Qibla pointer */}
                    <rect
                      x="121"
                      y="64"
                      width="18"
                      height="18"
                      rx="3"
                      fill="#111827"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <rect x="122" y="68" width="16" height="3" fill="#D4AF37" />
                    <rect
                      x="108"
                      y="86"
                      width="44"
                      height="16"
                      rx="8"
                      fill="#0D9488"
                    />
                    <text
                      x="130"
                      y="97"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9"
                      fontWeight="700"
                      letterSpacing="0.5"
                    >
                      KIBLAT
                    </text>
                  </g>

                  <circle
                    cx="130"
                    cy="130"
                    r="8"
                    fill="#0D9488"
                    stroke="var(--bg-card)"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              <div
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
                className="mt-4 flex flex-wrap items-center justify-center gap-4 rounded-xl border px-4 py-2.5 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0D9488]">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#0D9488]" />
                  Panah Hijau + Ka&apos;bah = Arah Kiblat
                </span>
                <span style={{ color: "var(--text-muted)" }}>
                  U = Utara (0°) • T = Timur • S = Selatan • B = Barat
                </span>
              </div>

              <div className="mt-4 text-center">
                <p
                  style={{ color: "var(--accent)" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  {activePreset ? `Kota ${activePreset.name}` : "Lokasi Terpilih"}
                </p>
                <p
                  style={{ color: "var(--text-primary)" }}
                  className="mt-1 text-3xl font-bold tracking-tight"
                >
                  {qibla.direction.toFixed(2)}° dari Utara
                </p>
                <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm font-medium">
                  Arah {formatCardinalDirection(qibla.direction)}
                  {deviceHeading !== null
                    ? ` • Arah Perangkat ${deviceHeading.toFixed(0)}°`
                    : ""}
                </p>
                <p
                  style={{ color: "var(--text-muted)" }}
                  className="mt-2 max-w-md text-xs leading-relaxed"
                >
                  {deviceHeading !== null
                    ? Math.abs(((compassRotation + 540) % 360) - 180) <= 5
                      ? "Posisi perangkat sudah tepat menghadap Kiblat."
                      : "Putar perangkat Anda hingga panah KIBLAT menunjuk lurus ke atas (▲)."
                    : requiresIosMotionPermission && !iosSensorGranted
                      ? "Ketuk kompas / layar sekali untuk mengaktifkan sensor arah iPhone."
                      : `Hadapkan U (0°) ke utara sejati — Kiblat mengarah ke ${formatCardinalDirection(qibla.direction)} (${qibla.direction.toFixed(1)}° searah jarum jam dari Utara).`}
                </p>
                <p
                  style={{ color: "var(--text-muted)" }}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    Koordinat: {qibla.latitude.toFixed(4)}, {qibla.longitude.toFixed(4)}
                  </span>
                </p>
              </div>
            </div>
          </section>
        )}

        <section
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
          className="rounded-2xl border p-6"
        >
          <h2
            style={{ color: "var(--text-primary)" }}
            className="text-sm font-semibold"
          >
            Pilih Kota di Indonesia
          </h2>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-xs">
            Gunakan pilihan kota cepat jika izin lokasi tidak aktif atau Anda ingin mengecek
            kota lain.
          </p>

          <div className="relative mt-3">
            <Search
              style={{ color: "var(--text-muted)" }}
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
            />
            <input
              type="search"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Cari nama kota (mis. Malang, Solo, Padang)..."
              aria-label="Cari kota di Indonesia"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="w-full rounded-xl border py-2 pl-10 pr-4 text-xs focus:outline-none sm:text-sm"
            />
          </div>

          <div className="mt-3 flex max-h-40 flex-wrap gap-2 overflow-y-auto">
            {filteredCities.length > 0 ? (
              filteredCities.map((preset) => {
                const isSelected = activePreset?.name === preset.name;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    aria-pressed={isSelected}
                    style={
                      isSelected
                        ? {
                            backgroundColor: "var(--accent)",
                            color: "var(--accent-contrast)",
                            borderColor: "var(--accent)",
                          }
                        : {
                            backgroundColor: "var(--bg-surface)",
                            color: "var(--text-primary)",
                            borderColor: "var(--border-subtle)",
                          }
                    }
                    className="rounded-xl border px-3 py-2 text-xs font-medium transition hover:opacity-85"
                  >
                    {preset.name}
                  </button>
                );
              })
            ) : (
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Kota &ldquo;{cityQuery}&rdquo; tidak ditemukan. Gunakan GPS otomatis di atas atau pilih kota terdekat.
              </p>
            )}
          </div>

          <details
            style={{ borderColor: "var(--border-subtle)" }}
            className="mt-5 border-t pt-4"
          >
            <summary
              style={{ color: "var(--text-muted)" }}
              className="cursor-pointer select-none text-xs font-semibold transition hover:opacity-80"
            >
              Opsi Lanjutan: Masukkan Koordinat Manual
            </summary>

            <form onSubmit={handleManualSubmit} className="mt-3">
              <p style={{ color: "var(--text-muted)" }} className="text-xs">
                Khusus jika ingin memasukkan titik lintang (Latitude) dan bujur (Longitude) sendiri.
              </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="qibla-latitude"
                  style={{ color: "var(--text-muted)" }}
                  className="mb-1 block text-xs font-medium"
                >
                  Latitude
                </label>
                <input
                  id="qibla-latitude"
                  aria-label="Latitude"
                  type="text"
                  inputMode="decimal"
                  placeholder="-6.2088"
                  value={latInput}
                  onChange={(e) => {
                    setLatInput(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                  className="w-full rounded-xl border px-3 py-2 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="qibla-longitude"
                  style={{ color: "var(--text-muted)" }}
                  className="mb-1 block text-xs font-medium"
                >
                  Longitude
                </label>
                <input
                  id="qibla-longitude"
                  aria-label="Longitude"
                  type="text"
                  inputMode="decimal"
                  placeholder="106.8456"
                  value={lngInput}
                  onChange={(e) => {
                    setLngInput(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                  className="w-full rounded-xl border px-3 py-2 text-sm focus:outline-none"
                />
              </div>
            </div>

            {validationError && (
              <p
                role="alert"
                style={{ color: "var(--accent)" }}
                className="mt-2.5 text-xs font-medium"
              >
                {validationError}
              </p>
            )}

            <button
              type="submit"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
            >
              <Compass className="h-4 w-4" />
              <span>Hitung Arah Kiblat</span>
            </button>
          </form>
          </details>
        </section>
      </main>
    </div>
  );
}

export type PrayerKey =
  | "imsak"
  | "subuh"
  | "terbit"
  | "dhuha"
  | "dzuhur"
  | "ashar"
  | "maghrib"
  | "isya";

export interface ShalatDay {
  tanggal: number;
  tanggal_lengkap: string;
  hari: string;
  imsak: string;
  subuh: string;
  terbit: string;
  dhuha: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
}

export interface ShalatSchedule {
  provinsi: string;
  kabkota: string;
  bulan: number;
  tahun: number;
  bulan_nama: string;
  jadwal: ShalatDay[];
}

export interface ShalatApiResponse<T> {
  code: number;
  message: string;
  data: T | null;
}

export const SHALAT_LOCATION_STORAGE_KEY = "quran_shalat_location";

export const INDONESIAN_MONTHS: string[] = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export const PRAYER_TIME_LABELS: { key: PrayerKey; label: string }[] = [
  { key: "imsak", label: "Imsak" },
  { key: "subuh", label: "Subuh" },
  { key: "terbit", label: "Terbit" },
  { key: "dhuha", label: "Dhuha" },
  { key: "dzuhur", label: "Dzuhur" },
  { key: "ashar", label: "Ashar" },
  { key: "maghrib", label: "Maghrib" },
  { key: "isya", label: "Isya" },
];

const MANDATORY_PRAYERS: { key: PrayerKey; label: string }[] = [
  { key: "subuh", label: "Subuh" },
  { key: "dzuhur", label: "Dzuhur" },
  { key: "ashar", label: "Ashar" },
  { key: "maghrib", label: "Maghrib" },
  { key: "isya", label: "Isya" },
];

const SHALAT_BASE_URL = "https://equran.id/api/v2/shalat";

async function parseShalatJson<T>(res: Response): Promise<ShalatApiResponse<T> | null> {
  try {
    return (await res.json()) as ShalatApiResponse<T>;
  } catch {
    return null;
  }
}

export async function getProvinsi(signal?: AbortSignal): Promise<string[]> {
  const res = await fetch(`${SHALAT_BASE_URL}/provinsi`, { signal });
  const json = await parseShalatJson<string[]>(res);

  if (!res.ok || !json || json.code !== 200 || !Array.isArray(json.data)) {
    throw new Error(
      json?.message || `Gagal memuat daftar provinsi (${res.status})`
    );
  }

  return json.data;
}

export async function getKabKota(
  provinsi: string,
  signal?: AbortSignal
): Promise<string[]> {
  const trimmedProvinsi = provinsi.trim();
  if (!trimmedProvinsi) {
    throw new Error("Provinsi wajib dipilih");
  }

  const url = `${SHALAT_BASE_URL}/kabkota?provinsi=${encodeURIComponent(trimmedProvinsi)}`;
  const res = await fetch(url, { signal });
  const json = await parseShalatJson<string[]>(res);

  if (!res.ok || !json || json.code !== 200 || !Array.isArray(json.data)) {
    throw new Error(
      json?.message || `Gagal memuat daftar kabupaten/kota (${res.status})`
    );
  }

  return json.data;
}

export async function getJadwalSholat(
  params: {
    provinsi: string;
    kabkota: string;
    bulan?: number;
    tahun?: number;
  },
  signal?: AbortSignal
): Promise<ShalatSchedule> {
  const provinsi = params.provinsi.trim();
  const kabkota = params.kabkota.trim();

  if (!provinsi || !kabkota) {
    throw new Error("Provinsi dan kabupaten/kota wajib dipilih");
  }

  const url = new URL(SHALAT_BASE_URL);
  url.searchParams.set("provinsi", provinsi);
  url.searchParams.set("kabkota", kabkota);
  if (params.bulan !== undefined) {
    url.searchParams.set("bulan", String(params.bulan));
  }
  if (params.tahun !== undefined) {
    url.searchParams.set("tahun", String(params.tahun));
  }

  const res = await fetch(url.toString(), { signal });
  const json = await parseShalatJson<ShalatSchedule>(res);

  if (
    !res.ok ||
    !json ||
    json.code !== 200 ||
    json.data === null ||
    !Array.isArray(json.data.jadwal)
  ) {
    throw new Error(
      json?.message || `Gagal memuat jadwal sholat (${res.status})`
    );
  }

  return json.data;
}

export function formatLocalDateISO(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function findTodaySchedule(
  jadwal: ShalatDay[],
  now: Date = new Date()
): ShalatDay | null {
  const todayISO = formatLocalDateISO(now);
  return jadwal.find((day) => day.tanggal_lengkap === todayISO) ?? null;
}

function normalizeTimeHHMM(rawTime: string): string | null {
  const match = rawTime.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return null;
  }
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function getNextPrayer(
  day: ShalatDay,
  now: Date = new Date()
): { key: PrayerKey; label: string; time: string } | null {
  const currentHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes()
  ).padStart(2, "0")}`;

  for (const prayer of MANDATORY_PRAYERS) {
    const rawTime = day[prayer.key];
    if (typeof rawTime !== "string") continue;
    const normalized = normalizeTimeHHMM(rawTime);
    if (!normalized) continue;
    if (normalized > currentHHMM) {
      return {
        key: prayer.key,
        label: prayer.label,
        time: rawTime.trim(),
      };
    }
  }

  return null;
}

export interface PrayerProgress {
  fromLabel: string;
  fromTime: string;
  toLabel: string;
  toTime: string;
  percent: number;
  remainingMinutes: number;
}

function toMinutes(hhmm: string): number | null {
  const normalized = normalizeTimeHHMM(hhmm);
  if (!normalized) return null;
  const [h, m] = normalized.split(":").map(Number);
  return h * 60 + m;
}

export function getPrayerProgress(
  day: ShalatDay,
  now: Date = new Date()
): PrayerProgress | null {
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const points = MANDATORY_PRAYERS.map((p) => ({
    label: p.label,
    time: day[p.key],
    minutes: toMinutes(day[p.key]),
  })).filter(
    (p): p is { label: string; time: string; minutes: number } => p.minutes !== null
  );

  if (points.length === 0) return null;

  const nextIdx = points.findIndex((p) => p.minutes > nowMinutes);
  if (nextIdx === 0) {
    const first = points[0];
    const total = Math.max(first.minutes, 1);
    const percent = Math.min(100, Math.max(0, Math.round((nowMinutes / total) * 100)));
    return {
      fromLabel: "Tengah Malam",
      fromTime: "00:00",
      toLabel: first.label,
      toTime: first.time,
      percent,
      remainingMinutes: first.minutes - nowMinutes,
    };
  }

  if (nextIdx > 0) {
    const prev = points[nextIdx - 1];
    const next = points[nextIdx];
    const span = Math.max(next.minutes - prev.minutes, 1);
    const elapsed = nowMinutes - prev.minutes;
    const percent = Math.min(100, Math.max(0, Math.round((elapsed / span) * 100)));
    return {
      fromLabel: prev.label,
      fromTime: prev.time,
      toLabel: next.label,
      toTime: next.time,
      percent,
      remainingMinutes: next.minutes - nowMinutes,
    };
  }

  const last = points[points.length - 1];
  const endOfDay = 24 * 60;
  const span = Math.max(endOfDay - last.minutes, 1);
  const elapsed = nowMinutes - last.minutes;
  const percent = Math.min(100, Math.max(0, Math.round((elapsed / span) * 100)));
  return {
    fromLabel: last.label,
    fromTime: last.time,
    toLabel: "Subuh Esok",
    toTime: points[0].time,
    percent,
    remainingMinutes: endOfDay - nowMinutes + points[0].minutes,
  };
}

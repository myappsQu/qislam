export interface QiblaData {
  latitude: number;
  longitude: number;
  direction: number;
}

export interface QiblaApiResponse {
  code: number;
  status: string;
  data?: QiblaData;
}

export interface CityPreset {
  name: string;
  latitude: number;
  longitude: number;
}

export const INDONESIAN_CITY_PRESETS: CityPreset[] = [
  { name: "Jakarta", latitude: -6.2088, longitude: 106.8456 },
  { name: "Bandung", latitude: -6.9175, longitude: 107.6191 },
  { name: "Semarang", latitude: -6.9667, longitude: 110.4167 },
  { name: "Yogyakarta", latitude: -7.7956, longitude: 110.3695 },
  { name: "Surabaya", latitude: -7.2575, longitude: 112.7521 },
  { name: "Medan", latitude: 3.5952, longitude: 98.6722 },
  { name: "Banda Aceh", latitude: 5.5483, longitude: 95.3238 },
  { name: "Makassar", latitude: -5.1477, longitude: 119.4327 },
];

const QIBLA_BASE_URL = "https://api.aladhan.com/v1/qibla";

const CARDINAL_DIRECTIONS = [
  "Utara",
  "Timur Laut",
  "Timur",
  "Tenggara",
  "Selatan",
  "Barat Daya",
  "Barat",
  "Barat Laut",
];

export function isValidCoordinates(latitude: number, longitude: number): boolean {
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

export function parseCoordinatesInput(
  latText: string,
  lngText: string
): { latitude: number; longitude: number } | null {
  const latTrimmed = latText.trim();
  const lngTrimmed = lngText.trim();
  if (!latTrimmed || !lngTrimmed) {
    return null;
  }

  const latitude = Number(latTrimmed);
  const longitude = Number(lngTrimmed);
  if (!isValidCoordinates(latitude, longitude)) {
    return null;
  }

  return { latitude, longitude };
}

export async function getQiblaDirection(
  latitude: number,
  longitude: number,
  signal?: AbortSignal
): Promise<QiblaData> {
  if (!isValidCoordinates(latitude, longitude)) {
    throw new Error("Koordinat latitude atau longitude tidak valid");
  }

  const res = await fetch(`${QIBLA_BASE_URL}/${latitude}/${longitude}`, {
    signal,
  });

  if (!res.ok) {
    throw new Error(`Gagal memuat arah kiblat (${res.status})`);
  }

  const json = (await res.json()) as QiblaApiResponse;
  if (
    json.code !== 200 ||
    !json.data ||
    typeof json.data.direction !== "number" ||
    !Number.isFinite(json.data.direction)
  ) {
    throw new Error("Data arah kiblat dari server tidak valid");
  }

  return json.data;
}

export function normalizeDegrees(deg: number): number {
  if (!Number.isFinite(deg)) {
    return 0;
  }
  const normalized = ((deg % 360) + 360) % 360;
  return normalized === 360 || Object.is(normalized, -0) ? 0 : normalized;
}

export function computeCompassRotation(
  qiblaDirection: number,
  deviceHeading: number | null
): number {
  return normalizeDegrees(
    deviceHeading === null ? qiblaDirection : qiblaDirection - deviceHeading
  );
}

export function formatCardinalDirection(deg: number): string {
  const normalized = normalizeDegrees(deg);
  const index = Math.round(normalized / 45) % 8;
  return CARDINAL_DIRECTIONS[index];
}

export function mapGeolocationError(code: number): string {
  switch (code) {
    case 1:
      return "Izin akses lokasi ditolak. Aktifkan izin lokasi di browser atau pilih kota/masukkan koordinat secara manual.";
    case 2:
      return "Informasi lokasi perangkat tidak tersedia saat ini. Silakan pilih kota atau masukkan koordinat secara manual.";
    case 3:
      return "Permintaan lokasi melebihi batas waktu. Coba lagi atau pilih kota/masukkan koordinat secara manual.";
    default:
      return "Gagal mendeteksi lokasi perangkat. Silakan pilih kota atau masukkan koordinat secara manual.";
  }
}

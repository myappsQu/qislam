export interface TajweedSegment {
  text: string;
  ruleCode: string | null;
}

export interface TajweedRuleMeta {
  label: string;
  color: string;
}

export const TAJWEED_RULE_META: Record<string, TajweedRuleMeta> = {
  a: { label: "Idgham Bighunnah", color: "#059669" },
  u: { label: "Idgham Bilaghunnah", color: "#16A34A" },
  w: { label: "Idgham Syafawi", color: "#65A30D" },
  d: { label: "Idgham Mutajanisain", color: "#6B7280" },
  b: { label: "Idgham Mutaqaribain", color: "#6B7280" },
  f: { label: "Ikhfa Haqiqi", color: "#9333EA" },
  c: { label: "Ikhfa Syafawi", color: "#C026D3" },
  i: { label: "Iqlab", color: "#0284C7" },
  g: { label: "Ghunnah", color: "#D97706" },
  q: { label: "Qalqalah", color: "#DC2626" },
  n: { label: "Mad Thabi'i", color: "#2563EB" },
  p: { label: "Mad Jaiz / Wajib", color: "#1D4ED8" },
  o: { label: "Mad Wajib Muttashil", color: "#1D4ED8" },
  m: { label: "Mad Lazim", color: "#1E40AF" },
  h: { label: "Hamzatul Washl", color: "#78716C" },
  s: { label: "Huruf Tidak Dibaca", color: "#78716C" },
  l: { label: "Lam Syamsiyah", color: "#78716C" },
};

export const TAJWEED_LEGEND: { label: string; color: string }[] = [
  { label: "Idgham Bighunnah", color: "#059669" },
  { label: "Idgham Bilaghunnah", color: "#16A34A" },
  { label: "Ikhfa", color: "#9333EA" },
  { label: "Iqlab", color: "#0284C7" },
  { label: "Ghunnah", color: "#D97706" },
  { label: "Qalqalah", color: "#DC2626" },
  { label: "Mad", color: "#2563EB" },
];

const TAG_PATTERN = /\[([a-z]+)(?::\d+)?\[([^\]]*)\]/g;

export function parseTajweedText(raw: string): TajweedSegment[] {
  if (!raw) return [];

  const segments: TajweedSegment[] = [];
  let lastIndex = 0;

  for (const match of raw.matchAll(TAG_PATTERN)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      segments.push({
        text: raw.slice(lastIndex, matchIndex),
        ruleCode: null,
      });
    }

    const ruleCode = match[1] ?? null;
    const innerText = match[2] ?? "";
    if (innerText) {
      segments.push({
        text: innerText,
        ruleCode,
      });
    }

    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < raw.length) {
    segments.push({
      text: raw.slice(lastIndex),
      ruleCode: null,
    });
  }

  return segments;
}

interface AlQuranCloudSurahResponse {
  code: number;
  data?: {
    ayahs?: Array<{
      numberInSurah: number;
      text: string;
    }>;
  };
}

const tajweedCache = new Map<number, Record<number, string>>();

export async function getSurahTajweed(
  surahNomor: number,
  signal?: AbortSignal
): Promise<Record<number, string>> {
  const cached = tajweedCache.get(surahNomor);
  if (cached) return cached;

  const res = await fetch(
    `https://api.alquran.cloud/v1/surah/${surahNomor}/quran-tajweed`,
    { signal }
  );

  if (!res.ok) {
    throw new Error(`Gagal memuat data tajwid (${res.status})`);
  }

  const json = (await res.json()) as AlQuranCloudSurahResponse;
  const ayahs = json.data?.ayahs;
  if (json.code !== 200 || !Array.isArray(ayahs)) {
    throw new Error("Format respons tajwid tidak valid");
  }

  const mapped: Record<number, string> = {};
  for (const ayah of ayahs) {
    mapped[ayah.numberInSurah] = ayah.text;
  }

  tajweedCache.set(surahNomor, mapped);
  return mapped;
}

export const TOTAL_MUSHAF_PAGES = 604;
export const MUSHAF_PAGE_STORAGE_KEY = "quran_mushaf_page";

export const JUZ_START_PAGES: { juz: number; page: number }[] = [
  { juz: 1, page: 1 },
  { juz: 2, page: 22 },
  { juz: 3, page: 42 },
  { juz: 4, page: 62 },
  { juz: 5, page: 82 },
  { juz: 6, page: 102 },
  { juz: 7, page: 121 },
  { juz: 8, page: 142 },
  { juz: 9, page: 162 },
  { juz: 10, page: 182 },
  { juz: 11, page: 201 },
  { juz: 12, page: 222 },
  { juz: 13, page: 242 },
  { juz: 14, page: 262 },
  { juz: 15, page: 282 },
  { juz: 16, page: 302 },
  { juz: 17, page: 322 },
  { juz: 18, page: 342 },
  { juz: 19, page: 362 },
  { juz: 20, page: 382 },
  { juz: 21, page: 402 },
  { juz: 22, page: 422 },
  { juz: 23, page: 442 },
  { juz: 24, page: 462 },
  { juz: 25, page: 482 },
  { juz: 26, page: 502 },
  { juz: 27, page: 522 },
  { juz: 28, page: 542 },
  { juz: 29, page: 562 },
  { juz: 30, page: 582 },
];

export interface MushafAyah {
  number: number;
  numberInSurah: number;
  text: string;
  juz: number;
  page: number;
  surah: {
    number: number;
    name: string;
    englishName: string;
  };
}

export interface MushafPageData {
  page: number;
  juz: number;
  ayahs: MushafAyah[];
}

interface AlQuranCloudPageResponse {
  code: number;
  data?: {
    number: number;
    ayahs?: MushafAyah[];
  };
}

const mushafCache = new Map<string, MushafPageData>();

export function toArabicIndicNumber(num: number): string {
  const digits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num)
    .split("")
    .map((d) => digits[Number(d)] ?? d)
    .join("");
}

export async function getMushafPage(
  page: number,
  tajweed: boolean,
  signal?: AbortSignal
): Promise<MushafPageData> {
  const safePage = Math.min(TOTAL_MUSHAF_PAGES, Math.max(1, Math.trunc(page)));
  const edition = tajweed ? "quran-tajweed" : "quran-uthmani";
  const cacheKey = `${safePage}:${edition}`;

  const cached = mushafCache.get(cacheKey);
  if (cached) return cached;

  const res = await fetch(
    `https://api.alquran.cloud/v1/page/${safePage}/${edition}`,
    { signal }
  );

  if (!res.ok) {
    throw new Error(`Gagal memuat halaman mushaf ${safePage} (${res.status})`);
  }

  const json = (await res.json()) as AlQuranCloudPageResponse;
  const ayahs = json.data?.ayahs;
  if (json.code !== 200 || !Array.isArray(ayahs) || ayahs.length === 0) {
    throw new Error(`Data halaman mushaf ${safePage} tidak valid`);
  }

  const data: MushafPageData = {
    page: safePage,
    juz: ayahs[0].juz,
    ayahs,
  };

  mushafCache.set(cacheKey, data);
  return data;
}

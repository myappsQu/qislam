import { afterEach, describe, expect, it, mock } from "bun:test";
import {
  extractDoaGroups,
  extractDoaTags,
  filterDoas,
  getAllDoa,
  getDoaById,
  type DoaItem,
} from "@/lib/doa";
import {
  INDONESIAN_MONTHS,
  PRAYER_TIME_LABELS,
  SHALAT_LOCATION_STORAGE_KEY,
  findTodaySchedule,
  formatLocalDateISO,
  getJadwalSholat,
  getKabKota,
  getNextPrayer,
  getProvinsi,
  type ShalatDay,
  type ShalatSchedule,
} from "@/lib/shalat";
import {
  INDONESIAN_CITY_PRESETS,
  computeCompassRotation,
  formatCardinalDirection,
  getQiblaDirection,
  isValidCoordinates,
  mapGeolocationError,
  normalizeDegrees,
  parseCoordinatesInput,
} from "@/lib/qiblat";

const originalFetch = globalThis.fetch;

function mockFetchOnce(
  handler: (input: RequestInfo | URL, init?: RequestInit) => Response | Promise<Response>
) {
  const fn = mock(handler);
  globalThis.fetch = fn as unknown as typeof fetch;
  return fn;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe("src/lib/doa.ts", () => {
  const sampleDoas: DoaItem[] = [
    {
      id: 1,
      grup: "Doa Sebelum dan Sesudah Tidur",
      nama: "Doa Sebelum Tidur",
      ar: "بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَأَمُوْتُ",
      tr: "Bismika Allahumma ahyaa wa amuut",
      idn: "Dengan nama-Mu ya Allah aku hidup dan aku mati",
      tentang: "HR. Al-Bukhari",
      tag: ["tidur", "malam"],
    },
    {
      id: 2,
      grup: "Doa Makan dan Minum",
      nama: "Doa Sebelum Makan",
      ar: "بِسْمِ اللّٰهِ",
      tr: "Bismillah",
      idn: "Dengan menyebut nama Allah",
      tentang: "HR. Abu Dawud",
      tag: ["makan", "harian"],
    },
    {
      id: 3,
      grup: "Doa Sebelum dan Sesudah Tidur",
      nama: "Doa Bangun Tidur",
      ar: "الْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا",
      tr: "Alhamdulillahil-ladzii ahyaanaa",
      idn: "Segala puji bagi Allah yang telah menghidupkan kami",
      tentang: "HR. Al-Bukhari",
      tag: ["pagi", "tidur"],
    },
  ];

  it("getAllDoa fetches base endpoint and returns DoaItem array", async () => {
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({ status: "success", total: 3, data: sampleDoas })
    );

    const result = await getAllDoa();

    expect(result).toEqual(sampleDoas);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url] = fetchMock.mock.calls[0] as [string, RequestInit?];
    expect(url).toBe("https://equran.id/api/doa");
  });

  it("getAllDoa encodes grup and tag query parameters and forwards AbortSignal", async () => {
    const controller = new AbortController();
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({ status: "success", data: [sampleDoas[0]] })
    );

    const result = await getAllDoa({
      grup: "Doa Makan & Minum",
      tag: "pagi hari",
      signal: controller.signal,
    });

    expect(result).toEqual([sampleDoas[0]]);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit?];
    const parsedUrl = new URL(url);
    expect(parsedUrl.origin + parsedUrl.pathname).toBe("https://equran.id/api/doa");
    expect(parsedUrl.searchParams.get("grup")).toBe("Doa Makan & Minum");
    expect(parsedUrl.searchParams.get("tag")).toBe("pagi hari");
    expect(init?.signal).toBe(controller.signal);
  });

  it("getAllDoa omits blank grup/tag parameters", async () => {
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({ status: "success", data: sampleDoas })
    );

    await getAllDoa({ grup: "   ", tag: "" });
    const [url] = fetchMock.mock.calls[0] as [string];
    expect(url).toBe("https://equran.id/api/doa");
  });

  it("getAllDoa throws on HTTP error or invalid API payload", async () => {
    mockFetchOnce(() => jsonResponse({ status: "error" }, 500));
    await expect(getAllDoa()).rejects.toThrow("500");

    mockFetchOnce(() => jsonResponse({ status: "error", data: [] }, 200));
    await expect(getAllDoa()).rejects.toThrow("tidak valid");

    mockFetchOnce(() => jsonResponse({ status: "success", data: null }, 200));
    await expect(getAllDoa()).rejects.toThrow("tidak valid");
  });

  it("getDoaById fetches encoded id with AbortSignal and validates response", async () => {
    const controller = new AbortController();
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({ status: "success", data: sampleDoas[1] })
    );

    const item = await getDoaById(2, controller.signal);
    expect(item).toEqual(sampleDoas[1]);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit?];
    expect(url).toBe("https://equran.id/api/doa/2");
    expect(init?.signal).toBe(controller.signal);
  });

  it("getDoaById encodes string IDs and rejects blank IDs or invalid responses", async () => {
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({ status: "success", data: sampleDoas[0] })
    );
    await expect(getDoaById("   ")).rejects.toThrow("tidak valid");
    expect(fetchMock).toHaveBeenCalledTimes(0);

    const encodedFetch = mockFetchOnce(() =>
      jsonResponse({ status: "success", data: sampleDoas[0] })
    );
    await getDoaById("doa 1/2");
    expect((encodedFetch.mock.calls[0] as [string])[0]).toBe(
      "https://equran.id/api/doa/doa%201%2F2"
    );

    mockFetchOnce(() => jsonResponse({ status: "error" }, 404));
    await expect(getDoaById(999)).rejects.toThrow("404");

    mockFetchOnce(() => jsonResponse({ status: "error", data: null }, 200));
    await expect(getDoaById(999)).rejects.toThrow("tidak ditemukan");
  });

  it("extractDoaGroups and extractDoaTags return unique sorted non-empty values", () => {
    const noisyDoas: DoaItem[] = [
      ...sampleDoas,
      {
        ...sampleDoas[0],
        id: 4,
        grup: "  ",
        tag: ["  ", "harian", " tidur "],
      },
    ];

    expect(extractDoaGroups(noisyDoas)).toEqual([
      "Doa Makan dan Minum",
      "Doa Sebelum dan Sesudah Tidur",
    ]);
    expect(extractDoaTags(noisyDoas)).toEqual(["harian", "makan", "malam", "pagi", "tidur"]);
  });

  it("filterDoas filters by grup, tag, and case-insensitive query across fields", () => {
    expect(filterDoas(sampleDoas, {})).toHaveLength(3);
    expect(filterDoas(sampleDoas, { grup: "Semua", tag: "semua" })).toHaveLength(3);

    expect(filterDoas(sampleDoas, { grup: "Doa Makan dan Minum" })).toEqual([
      sampleDoas[1],
    ]);

    expect(filterDoas(sampleDoas, { tag: "tidur" }).map((d) => d.id)).toEqual([1, 3]);

    // Match in Latin transliteration
    expect(filterDoas(sampleDoas, { query: "AHYAA" }).map((d) => d.id)).toEqual([1, 3]);
    // Match in Indonesian meaning
    expect(filterDoas(sampleDoas, { query: "menyebut nama" })).toEqual([sampleDoas[1]]);
    // Match in Arabic text
    expect(filterDoas(sampleDoas, { query: "أَحْيَانَا" })).toEqual([sampleDoas[2]]);
    // Match in tag
    expect(filterDoas(sampleDoas, { query: "MALAM" })).toEqual([sampleDoas[0]]);
    // Combined filters
    expect(
      filterDoas(sampleDoas, {
        grup: "Doa Sebelum dan Sesudah Tidur",
        tag: "tidur",
        query: "bangun",
      })
    ).toEqual([sampleDoas[2]]);
  });
});

describe("src/lib/shalat.ts", () => {
  const sampleDay: ShalatDay = {
    tanggal: 10,
    tanggal_lengkap: "2026-12-10",
    hari: "Kamis",
    imsak: "03:56",
    subuh: "04:06",
    terbit: "05:25",
    dhuha: "05:54",
    dzuhur: "11:45",
    ashar: "15:10",
    maghrib: "17:58",
    isya: "19:13",
  };

  const sampleSchedule: ShalatSchedule = {
    provinsi: "DKI Jakarta",
    kabkota: "Kota Jakarta",
    bulan: 12,
    tahun: 2026,
    bulan_nama: "Desember",
    jadwal: [sampleDay],
  };

  it("exports expected constants", () => {
    expect(SHALAT_LOCATION_STORAGE_KEY).toBe("quran_shalat_location");
    expect(INDONESIAN_MONTHS).toHaveLength(12);
    expect(INDONESIAN_MONTHS[0]).toBe("Januari");
    expect(INDONESIAN_MONTHS[11]).toBe("Desember");
    expect(PRAYER_TIME_LABELS.map((p) => p.key)).toEqual([
      "imsak",
      "subuh",
      "terbit",
      "dhuha",
      "dzuhur",
      "ashar",
      "maghrib",
      "isya",
    ]);
  });

  it("getProvinsi fetches province list and throws on HTTP or API errors", async () => {
    const controller = new AbortController();
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({
        code: 200,
        message: "OK",
        data: ["DKI Jakarta", "Jawa Barat"],
      })
    );

    const provinces = await getProvinsi(controller.signal);
    expect(provinces).toEqual(["DKI Jakarta", "Jawa Barat"]);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit?];
    expect(url).toBe("https://equran.id/api/v2/shalat/provinsi");
    expect(init?.signal).toBe(controller.signal);

    mockFetchOnce(() =>
      jsonResponse({ code: 500, message: "Server sibuk", data: null }, 500)
    );
    await expect(getProvinsi()).rejects.toThrow("Server sibuk");

    mockFetchOnce(() => new Response("not json", { status: 502 }));
    await expect(getProvinsi()).rejects.toThrow("502");
  });

  it("getKabKota encodes provinsi query param and handles errors", async () => {
    const emptyFetch = mockFetchOnce(() => jsonResponse({ code: 200, data: [] }));
    await expect(getKabKota("   ")).rejects.toThrow("wajib dipilih");
    expect(emptyFetch).toHaveBeenCalledTimes(0);

    const controller = new AbortController();
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({ code: 200, message: "OK", data: ["Kota Yogyakarta"] })
    );
    const cities = await getKabKota("DI Yogyakarta", controller.signal);
    expect(cities).toEqual(["Kota Yogyakarta"]);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit?];
    expect(url).toBe(
      "https://equran.id/api/v2/shalat/kabkota?provinsi=DI%20Yogyakarta"
    );
    expect(init?.signal).toBe(controller.signal);

    mockFetchOnce(() =>
      jsonResponse({ code: 404, message: "Provinsi tidak ditemukan", data: null }, 404)
    );
    await expect(getKabKota("Atlantis")).rejects.toThrow("Provinsi tidak ditemukan");
  });

  it("getJadwalSholat encodes params, passes signal, and validates response", async () => {
    const emptyFetch = mockFetchOnce(() => jsonResponse({ code: 200, data: sampleSchedule }));
    await expect(
      getJadwalSholat({ provinsi: "", kabkota: "Kota Jakarta" })
    ).rejects.toThrow("wajib dipilih");
    await expect(
      getJadwalSholat({ provinsi: "DKI Jakarta", kabkota: "  " })
    ).rejects.toThrow("wajib dipilih");
    expect(emptyFetch).toHaveBeenCalledTimes(0);

    const controller = new AbortController();
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({ code: 200, message: "Jadwal shalat berhasil diambil", data: sampleSchedule })
    );

    const schedule = await getJadwalSholat(
      {
        provinsi: "DKI Jakarta",
        kabkota: "Kota Jakarta",
        bulan: 12,
        tahun: 2026,
      },
      controller.signal
    );

    expect(schedule).toEqual(sampleSchedule);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit?];
    const parsed = new URL(url);
    expect(parsed.origin + parsed.pathname).toBe("https://equran.id/api/v2/shalat");
    expect(parsed.searchParams.get("provinsi")).toBe("DKI Jakarta");
    expect(parsed.searchParams.get("kabkota")).toBe("Kota Jakarta");
    expect(parsed.searchParams.get("bulan")).toBe("12");
    expect(parsed.searchParams.get("tahun")).toBe("2026");
    expect(init?.signal).toBe(controller.signal);

    mockFetchOnce(() =>
      jsonResponse({ code: 404, message: "Wilayah tidak ditemukan", data: null }, 404)
    );
    await expect(
      getJadwalSholat({ provinsi: "DKI Jakarta", kabkota: "Salah" })
    ).rejects.toThrow("Wilayah tidak ditemukan");

    mockFetchOnce(() =>
      jsonResponse({ code: 200, message: "OK", data: { ...sampleSchedule, jadwal: null } })
    );
    await expect(
      getJadwalSholat({ provinsi: "DKI Jakarta", kabkota: "Kota Jakarta" })
    ).rejects.toThrow("OK");
  });

  it("formatLocalDateISO and findTodaySchedule use local calendar date", () => {
    const date = new Date(2026, 0, 5, 23, 55, 0); // Jan 5 2026 local
    expect(formatLocalDateISO(date)).toBe("2026-01-05");

    const dec10 = new Date(2026, 11, 10, 8, 30, 0);
    expect(formatLocalDateISO(dec10)).toBe("2026-12-10");
    expect(findTodaySchedule([sampleDay], dec10)).toEqual(sampleDay);

    const dec11 = new Date(2026, 11, 11, 8, 30, 0);
    expect(findTodaySchedule([sampleDay], dec11)).toBeNull();
  });

  it("getNextPrayer checks strictly the 5 mandatory prayers and returns null after Isya", () => {
    // Before Imsak (03:50): should skip Imsak (03:56) and pick Subuh (04:06)
    expect(getNextPrayer(sampleDay, new Date(2026, 11, 10, 3, 50))).toEqual({
      key: "subuh",
      label: "Subuh",
      time: "04:06",
    });

    // At exact Subuh time (04:06): strictly greater -> skips Subuh, Terbit, Dhuha -> picks Dzuhur
    expect(getNextPrayer(sampleDay, new Date(2026, 11, 10, 4, 6))).toEqual({
      key: "dzuhur",
      label: "Dzuhur",
      time: "11:45",
    });

    // At 05:00 (before Terbit 05:25 and Dhuha 05:54): still picks Dzuhur (not Terbit/Dhuha)
    expect(getNextPrayer(sampleDay, new Date(2026, 11, 10, 5, 0))).toEqual({
      key: "dzuhur",
      label: "Dzuhur",
      time: "11:45",
    });

    expect(getNextPrayer(sampleDay, new Date(2026, 11, 10, 12, 0))).toEqual({
      key: "ashar",
      label: "Ashar",
      time: "15:10",
    });

    expect(getNextPrayer(sampleDay, new Date(2026, 11, 10, 16, 0))).toEqual({
      key: "maghrib",
      label: "Maghrib",
      time: "17:58",
    });

    expect(getNextPrayer(sampleDay, new Date(2026, 11, 10, 18, 30))).toEqual({
      key: "isya",
      label: "Isya",
      time: "19:13",
    });

    // At exact Isya time and post-Isya: null
    expect(getNextPrayer(sampleDay, new Date(2026, 11, 10, 19, 13))).toBeNull();
    expect(getNextPrayer(sampleDay, new Date(2026, 11, 10, 22, 45))).toBeNull();
  });
});

describe("src/lib/qiblat.ts", () => {
  it("provides valid Indonesian city presets", () => {
    expect(INDONESIAN_CITY_PRESETS.length).toBeGreaterThan(0);
    for (const preset of INDONESIAN_CITY_PRESETS) {
      expect(preset.name.length).toBeGreaterThan(0);
      expect(isValidCoordinates(preset.latitude, preset.longitude)).toBe(true);
    }
  });

  it("isValidCoordinates validates bounds and finiteness", () => {
    expect(isValidCoordinates(0, 0)).toBe(true);
    expect(isValidCoordinates(-90, -180)).toBe(true);
    expect(isValidCoordinates(90, 180)).toBe(true);
    expect(isValidCoordinates(-6.2088, 106.8456)).toBe(true);

    expect(isValidCoordinates(90.001, 0)).toBe(false);
    expect(isValidCoordinates(-90.001, 0)).toBe(false);
    expect(isValidCoordinates(0, 180.001)).toBe(false);
    expect(isValidCoordinates(0, -180.001)).toBe(false);
    expect(isValidCoordinates(Number.NaN, 106)).toBe(false);
    expect(isValidCoordinates(0, Number.POSITIVE_INFINITY)).toBe(false);
  });

  it("parseCoordinatesInput rejects blank strings and invalid inputs while accepting valid numbers", () => {
    expect(parseCoordinatesInput("", "")).toBeNull();
    expect(parseCoordinatesInput("   ", "106.8456")).toBeNull();
    expect(parseCoordinatesInput("-6.2088", "   ")).toBeNull();
    expect(parseCoordinatesInput("abc", "106.8456")).toBeNull();
    expect(parseCoordinatesInput("95", "106.8456")).toBeNull();

    expect(parseCoordinatesInput(" 0 ", " 0 ")).toEqual({
      latitude: 0,
      longitude: 0,
    });
    expect(parseCoordinatesInput(" -6.2088 ", " 106.8456 ")).toEqual({
      latitude: -6.2088,
      longitude: 106.8456,
    });
  });

  it("getQiblaDirection validates coordinates, calls AlAdhan endpoint, and handles errors", async () => {
    const invalidFetch = mockFetchOnce(() => jsonResponse({ code: 200 }));
    await expect(getQiblaDirection(91, 106)).rejects.toThrow("tidak valid");
    await expect(getQiblaDirection(Number.NaN, 106)).rejects.toThrow("tidak valid");
    expect(invalidFetch).toHaveBeenCalledTimes(0);

    const controller = new AbortController();
    const fetchMock = mockFetchOnce(() =>
      jsonResponse({
        code: 200,
        status: "OK",
        data: {
          latitude: -6.2088,
          longitude: 106.8456,
          direction: 295.15174505875416,
        },
      })
    );

    const data = await getQiblaDirection(-6.2088, 106.8456, controller.signal);
    expect(data).toEqual({
      latitude: -6.2088,
      longitude: 106.8456,
      direction: 295.15174505875416,
    });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit?];
    expect(url).toBe("https://api.aladhan.com/v1/qibla/-6.2088/106.8456");
    expect(init?.signal).toBe(controller.signal);

    mockFetchOnce(() => jsonResponse({ code: 500 }, 500));
    await expect(getQiblaDirection(-6.2088, 106.8456)).rejects.toThrow("500");

    mockFetchOnce(() => jsonResponse({ code: 400, status: "BAD_REQUEST" }, 200));
    await expect(getQiblaDirection(-6.2088, 106.8456)).rejects.toThrow("tidak valid");

    mockFetchOnce(() =>
      jsonResponse({ code: 200, status: "OK", data: { latitude: 0, longitude: 0 } }, 200)
    );
    await expect(getQiblaDirection(0, 0)).rejects.toThrow("tidak valid");
  });

  it("normalizeDegrees and computeCompassRotation normalize angles cleanly", () => {
    expect(normalizeDegrees(0)).toBe(0);
    expect(normalizeDegrees(-0)).toBe(0);
    expect(normalizeDegrees(360)).toBe(0);
    expect(normalizeDegrees(725)).toBe(5);
    expect(normalizeDegrees(-90)).toBe(270);
    expect(normalizeDegrees(Number.NaN)).toBe(0);
    expect(normalizeDegrees(Number.POSITIVE_INFINITY)).toBe(0);

    expect(computeCompassRotation(295.15, null)).toBeCloseTo(295.15, 5);
    expect(computeCompassRotation(295.15, 300)).toBeCloseTo(355.15, 5);
    expect(computeCompassRotation(40, 100)).toBe(300);
  });

  it("formatCardinalDirection maps angles to 8 Indonesian cardinal directions", () => {
    expect(formatCardinalDirection(0)).toBe("Utara");
    expect(formatCardinalDirection(45)).toBe("Timur Laut");
    expect(formatCardinalDirection(90)).toBe("Timur");
    expect(formatCardinalDirection(135)).toBe("Tenggara");
    expect(formatCardinalDirection(180)).toBe("Selatan");
    expect(formatCardinalDirection(225)).toBe("Barat Daya");
    expect(formatCardinalDirection(270)).toBe("Barat");
    expect(formatCardinalDirection(295.15)).toBe("Barat Laut");
    expect(formatCardinalDirection(315)).toBe("Barat Laut");
    expect(formatCardinalDirection(359)).toBe("Utara");
  });

  it("mapGeolocationError returns distinct Indonesian messages for standard codes", () => {
    const err1 = mapGeolocationError(1);
    const err2 = mapGeolocationError(2);
    const err3 = mapGeolocationError(3);
    const errDefault = mapGeolocationError(99);

    expect(err1.toLowerCase()).toContain("ditolak");
    expect(err2.toLowerCase()).toContain("tidak tersedia");
    expect(err3.toLowerCase()).toContain("batas waktu");
    expect(errDefault.toLowerCase()).toContain("gagal");
    expect(new Set([err1, err2, err3, errDefault]).size).toBe(4);
  });
});

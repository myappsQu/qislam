import { describe, expect, it } from "bun:test";
import type { Ayat } from "@/lib/equran";
import { findPageIndexForAyat, paginateAyats } from "@/lib/pagination";
import readerReducer, {
  decreaseFontScale,
  hydrateReader,
  increaseFontScale,
  setAyatsPerPage,
  setFontScale,
  setLastRead,
  setQari,
  setTheme,
  setViewMode,
  toggleKeepScreenOn,
  setKeepScreenOn,
  toggleLatin,
  toggleTranslation,
  type ReaderState,
} from "@/store/readerSlice";
import { makeStore } from "@/store/store";

function createAyats(count: number): Ayat[] {
  return Array.from({ length: count }, (_, idx) => {
    const nomorAyat = idx + 1;
    return {
      nomorAyat,
      teksArab: `آية ${nomorAyat}`,
      teksLatin: `Ayat ${nomorAyat}`,
      teksIndonesia: `Terjemahan ayat ${nomorAyat}`,
      audio: {
        "01": `https://example.com/01/${nomorAyat}.mp3`,
        "02": `https://example.com/02/${nomorAyat}.mp3`,
        "03": `https://example.com/03/${nomorAyat}.mp3`,
        "04": `https://example.com/04/${nomorAyat}.mp3`,
        "05": `https://example.com/05/${nomorAyat}.mp3`,
      },
    };
  });
}

describe("src/store/readerSlice.ts", () => {
  it("initializes with expected defaults", () => {
    const store = makeStore();
    expect(store.getState().reader).toEqual({
      theme: "sepia",
      viewMode: "book",
      fontScale: "md",
      showLatin: true,
      showTranslation: true,
      showTajweed: false,
      qari: "05",
      ayatsPerPage: 5,
      keepScreenOn: true,
      lastRead: null,
      bookmarks: [],
    });
  });

  it("handles theme, viewMode, fontScale, toggles, qari, and lastRead actions", () => {
    const store = makeStore();

    store.dispatch(setTheme("dark"));
    store.dispatch(setViewMode("list"));
    store.dispatch(setFontScale("sm"));
    store.dispatch(decreaseFontScale()); // stays at sm
    expect(store.getState().reader.fontScale).toBe("sm");

    store.dispatch(increaseFontScale());
    expect(store.getState().reader.fontScale).toBe("md");
    store.dispatch(increaseFontScale());
    store.dispatch(increaseFontScale());
    store.dispatch(increaseFontScale()); // clamped at xl
    expect(store.getState().reader.fontScale).toBe("xl");

    store.dispatch(toggleLatin());
    store.dispatch(toggleTranslation());
    store.dispatch(toggleKeepScreenOn());
    expect(store.getState().reader.keepScreenOn).toBe(false);
    store.dispatch(setKeepScreenOn(true));
    expect(store.getState().reader.keepScreenOn).toBe(true);
    store.dispatch(setQari("03"));
    store.dispatch(setQari("99" as never)); // invalid qari ignored
    store.dispatch(
      setLastRead({
        suratNomor: 2,
        suratNamaLatin: "Al-Baqarah",
        ayatNomor: 255,
      })
    );

    const state = store.getState().reader;
    expect(state.theme).toBe("dark");
    expect(state.viewMode).toBe("list");
    expect(state.showLatin).toBe(false);
    expect(state.showTranslation).toBe(false);
    expect(state.qari).toBe("03");
    expect(state.lastRead?.suratNomor).toBe(2);
    expect(state.lastRead?.suratNamaLatin).toBe("Al-Baqarah");
    expect(state.lastRead?.ayatNomor).toBe(255);
    expect(typeof state.lastRead?.updatedAt).toBe("number");

    store.dispatch(setLastRead(null));
    expect(store.getState().reader.lastRead).toBeNull();
  });

  it("setAyatsPerPage accepts valid positive integers and rejects 0, negative, NaN, Infinity, and floats", () => {
    const store = makeStore();

    store.dispatch(setAyatsPerPage(10));
    expect(store.getState().reader.ayatsPerPage).toBe(10);

    store.dispatch(setAyatsPerPage(15));
    expect(store.getState().reader.ayatsPerPage).toBe(15);

    for (const invalid of [0, -5, Number.NaN, Number.POSITIVE_INFINITY, 5.5]) {
      store.dispatch(setAyatsPerPage(invalid));
      expect(store.getState().reader.ayatsPerPage).toBe(15);
    }

    store.dispatch(setAyatsPerPage(5));
    expect(store.getState().reader.ayatsPerPage).toBe(5);
  });

  it("hydrateReader applies valid preferences and sanitizes malformed values back to safe defaults", () => {
    const store = makeStore();

    store.dispatch(
      hydrateReader({
        theme: "light",
        viewMode: "list",
        fontScale: "lg",
        showLatin: false,
        showTranslation: false,
        qari: "02",
        ayatsPerPage: 10,
        keepScreenOn: false,
        lastRead: {
          suratNomor: 18,
          suratNamaLatin: "Al-Kahfi",
          ayatNomor: 10,
          updatedAt: 1700000000000,
        },
      })
    );

    expect(store.getState().reader).toEqual({
      theme: "light",
      viewMode: "list",
      fontScale: "lg",
      showLatin: false,
      showTranslation: false,
      showTajweed: false,
      qari: "02",
      ayatsPerPage: 10,
      keepScreenOn: false,
      lastRead: {
        suratNomor: 18,
        suratNamaLatin: "Al-Kahfi",
        ayatNomor: 10,
        updatedAt: 1700000000000,
      },
      bookmarks: [],
    });

    // Fresh store receiving malformed localStorage payload
    const corruptedState = readerReducer(undefined, {
      type: hydrateReader.type,
      payload: {
        theme: "midnight",
        viewMode: "grid",
        fontScale: "xxl",
        showLatin: "yes",
        showTranslation: 0,
        qari: "99",
        ayatsPerPage: 0,
        keepScreenOn: "yes",
        lastRead: {
          suratNomor: 0,
          suratNamaLatin: "",
          ayatNomor: -1,
          updatedAt: Number.NaN,
        },
      } as unknown as Partial<ReaderState>,
    });

    expect(corruptedState).toEqual({
      theme: "sepia",
      viewMode: "book",
      fontScale: "md",
      showLatin: true,
      showTranslation: true,
      showTajweed: false,
      qari: "05",
      ayatsPerPage: 5,
      keepScreenOn: true,
      lastRead: null,
      bookmarks: [],
    });

    // Additional malformed ayatsPerPage variants (-5, NaN, string)
    for (const badAyatsPerPage of [-5, Number.NaN, 2.5, "10", null]) {
      const next = readerReducer(
        undefined,
        hydrateReader({
          ayatsPerPage: badAyatsPerPage,
        } as unknown as Partial<ReaderState>)
      );
      expect(next.ayatsPerPage).toBe(5);
    }

    // Non-object payload is safely ignored
    const afterNull = readerReducer(
      corruptedState,
      hydrateReader(null as unknown as Partial<ReaderState>)
    );
    expect(afterNull).toEqual(corruptedState);
  });
});

describe("src/lib/pagination.ts", () => {
  const ayats23 = createAyats(23);

  it("paginateAyats splits ayats cleanly for ayatsPerPage = 5, 10, and 15", () => {
    const pages5 = paginateAyats(ayats23, 5);
    expect(pages5.map((p) => p.length)).toEqual([5, 5, 5, 5, 3]);
    expect(pages5[0][0].nomorAyat).toBe(1);
    expect(pages5[4][2].nomorAyat).toBe(23);

    const pages10 = paginateAyats(ayats23, 10);
    expect(pages10.map((p) => p.length)).toEqual([10, 10, 3]);
    expect(pages10[1][0].nomorAyat).toBe(11);

    const pages15 = paginateAyats(ayats23, 15);
    expect(pages15.map((p) => p.length)).toEqual([15, 8]);
    expect(pages15[1][0].nomorAyat).toBe(16);
  });

  it("paginateAyats handles empty arrays and non-positive perPage safely", () => {
    expect(paginateAyats([], 5)).toEqual([]);
    expect(paginateAyats(ayats23, 0)).toEqual([ayats23]);
    expect(paginateAyats(ayats23, -5)).toEqual([ayats23]);
  });

  it("findPageIndexForAyat resolves target pages for ayatsPerPage = 5, 10, and 15", () => {
    const pages5 = paginateAyats(ayats23, 5);
    expect(findPageIndexForAyat(pages5, 1)).toBe(0);
    expect(findPageIndexForAyat(pages5, 5)).toBe(0);
    expect(findPageIndexForAyat(pages5, 6)).toBe(1);
    expect(findPageIndexForAyat(pages5, 23)).toBe(4);
    expect(findPageIndexForAyat(pages5, 999)).toBe(0);

    const pages10 = paginateAyats(ayats23, 10);
    expect(findPageIndexForAyat(pages10, 10)).toBe(0);
    expect(findPageIndexForAyat(pages10, 11)).toBe(1);
    expect(findPageIndexForAyat(pages10, 21)).toBe(2);

    const pages15 = paginateAyats(ayats23, 15);
    expect(findPageIndexForAyat(pages15, 15)).toBe(0);
    expect(findPageIndexForAyat(pages15, 16)).toBe(1);
    expect(findPageIndexForAyat([], 1)).toBe(0);
  });
});

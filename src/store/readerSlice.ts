import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { QariCode } from "@/lib/equran";
import type { BookmarkItem, LastRead } from "@/lib/reading-storage";

export type ViewMode = "book" | "list";
export type FontScale = "sm" | "md" | "lg" | "xl";
export type ThemeMode = "light" | "sepia" | "dark";

const FONT_ORDER: FontScale[] = ["sm", "md", "lg", "xl"];
const VALID_THEMES: ReadonlySet<ThemeMode> = new Set(["light", "sepia", "dark"]);
const VALID_VIEW_MODES: ReadonlySet<ViewMode> = new Set(["book", "list"]);
const VALID_FONT_SCALES: ReadonlySet<FontScale> = new Set(["sm", "md", "lg", "xl"]);
const VALID_QARIS: ReadonlySet<QariCode> = new Set(["01", "02", "03", "04", "05"]);

function isValidAyatsPerPage(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 1;
}

function isValidLastRead(value: unknown): value is LastRead {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.suratNomor === "number" &&
    Number.isInteger(candidate.suratNomor) &&
    candidate.suratNomor >= 1 &&
    typeof candidate.suratNamaLatin === "string" &&
    candidate.suratNamaLatin.trim().length > 0 &&
    typeof candidate.ayatNomor === "number" &&
    Number.isInteger(candidate.ayatNomor) &&
    candidate.ayatNomor >= 1 &&
    typeof candidate.updatedAt === "number" &&
    Number.isFinite(candidate.updatedAt)
  );
}

function isValidBookmark(value: unknown): value is BookmarkItem {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.suratNomor === "number" &&
    Number.isInteger(candidate.suratNomor) &&
    candidate.suratNomor >= 1 &&
    typeof candidate.suratNamaLatin === "string" &&
    typeof candidate.ayatNomor === "number" &&
    Number.isInteger(candidate.ayatNomor) &&
    candidate.ayatNomor >= 1 &&
    typeof candidate.teksArab === "string" &&
    typeof candidate.teksIndonesia === "string" &&
    typeof candidate.createdAt === "number"
  );
}

export interface ReaderState {
  theme: ThemeMode;
  viewMode: ViewMode;
  fontScale: FontScale;
  showLatin: boolean;
  showTranslation: boolean;
  showTajweed: boolean;
  qari: QariCode;
  ayatsPerPage: number;
  keepScreenOn: boolean;
  lastRead: LastRead | null;
  bookmarks: BookmarkItem[];
}

const initialState: ReaderState = {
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
};

const readerSlice = createSlice({
  name: "reader",
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
    },
    setViewMode(state, action: PayloadAction<ViewMode>) {
      state.viewMode = action.payload;
    },
    setFontScale(state, action: PayloadAction<FontScale>) {
      state.fontScale = action.payload;
    },
    increaseFontScale(state) {
      const idx = FONT_ORDER.indexOf(state.fontScale);
      if (idx < FONT_ORDER.length - 1) {
        state.fontScale = FONT_ORDER[idx + 1];
      }
    },
    decreaseFontScale(state) {
      const idx = FONT_ORDER.indexOf(state.fontScale);
      if (idx > 0) {
        state.fontScale = FONT_ORDER[idx - 1];
      }
    },
    resetFontScale(state) {
      state.fontScale = "md";
    },
    toggleLatin(state) {
      state.showLatin = !state.showLatin;
    },
    toggleTranslation(state) {
      state.showTranslation = !state.showTranslation;
    },
    toggleTajweed(state) {
      state.showTajweed = !state.showTajweed;
    },
    setQari(state, action: PayloadAction<QariCode>) {
      if (VALID_QARIS.has(action.payload)) {
        state.qari = action.payload;
      }
    },
    setAyatsPerPage(state, action: PayloadAction<number>) {
      if (isValidAyatsPerPage(action.payload)) {
        state.ayatsPerPage = action.payload;
      }
    },
    toggleKeepScreenOn(state) {
      state.keepScreenOn = !state.keepScreenOn;
    },
    setKeepScreenOn(state, action: PayloadAction<boolean>) {
      state.keepScreenOn = action.payload;
    },
    setLastRead(state, action: PayloadAction<Omit<LastRead, "updatedAt"> | null>) {
      state.lastRead = action.payload
        ? { ...action.payload, updatedAt: Date.now() }
        : null;
    },
    toggleBookmark(state, action: PayloadAction<Omit<BookmarkItem, "createdAt">>) {
      const { suratNomor, ayatNomor } = action.payload;
      const existingIdx = state.bookmarks.findIndex(
        (b) => b.suratNomor === suratNomor && b.ayatNomor === ayatNomor
      );
      if (existingIdx >= 0) {
        state.bookmarks.splice(existingIdx, 1);
      } else {
        state.bookmarks.unshift({ ...action.payload, createdAt: Date.now() });
      }
    },
    removeBookmark(
      state,
      action: PayloadAction<{ suratNomor: number; ayatNomor: number }>
    ) {
      state.bookmarks = state.bookmarks.filter(
        (b) =>
          !(
            b.suratNomor === action.payload.suratNomor &&
            b.ayatNomor === action.payload.ayatNomor
          )
      );
    },
    hydrateReader(state, action: PayloadAction<Partial<ReaderState>>) {
      const payload = action.payload;
      if (!payload || typeof payload !== "object") {
        return;
      }

      if (payload.theme && VALID_THEMES.has(payload.theme)) {
        state.theme = payload.theme;
      }
      if (payload.viewMode && VALID_VIEW_MODES.has(payload.viewMode)) {
        state.viewMode = payload.viewMode;
      }
      if (payload.fontScale && VALID_FONT_SCALES.has(payload.fontScale)) {
        state.fontScale = payload.fontScale;
      }
      if (typeof payload.showLatin === "boolean") {
        state.showLatin = payload.showLatin;
      }
      if (typeof payload.showTranslation === "boolean") {
        state.showTranslation = payload.showTranslation;
      }
      if (typeof payload.showTajweed === "boolean") {
        state.showTajweed = payload.showTajweed;
      }
      if (payload.qari && VALID_QARIS.has(payload.qari)) {
        state.qari = payload.qari;
      }
      if (isValidAyatsPerPage(payload.ayatsPerPage)) {
        state.ayatsPerPage = payload.ayatsPerPage;
      }
      if (typeof payload.keepScreenOn === "boolean") {
        state.keepScreenOn = payload.keepScreenOn;
      }
      if (payload.lastRead === null) {
        state.lastRead = null;
      } else if (isValidLastRead(payload.lastRead)) {
        state.lastRead = payload.lastRead;
      }
      if (Array.isArray(payload.bookmarks)) {
        state.bookmarks = payload.bookmarks.filter(isValidBookmark);
      }
    },
  },
});

export const {
  setTheme,
  setViewMode,
  setFontScale,
  increaseFontScale,
  decreaseFontScale,
  resetFontScale,
  toggleLatin,
  toggleTranslation,
  toggleTajweed,
  setQari,
  setAyatsPerPage,
  toggleKeepScreenOn,
  setKeepScreenOn,
  setLastRead,
  toggleBookmark,
  removeBookmark,
  hydrateReader,
} = readerSlice.actions;

export default readerSlice.reducer;

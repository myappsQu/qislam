import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { QariCode } from "@/lib/equran";
import type { LastRead } from "@/lib/reading-storage";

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

export interface ReaderState {
  theme: ThemeMode;
  viewMode: ViewMode;
  fontScale: FontScale;
  showLatin: boolean;
  showTranslation: boolean;
  qari: QariCode;
  ayatsPerPage: number;
  lastRead: LastRead | null;
}

const initialState: ReaderState = {
  theme: "sepia",
  viewMode: "book",
  fontScale: "md",
  showLatin: true,
  showTranslation: true,
  qari: "05",
  ayatsPerPage: 5,
  lastRead: null,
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
    setLastRead(state, action: PayloadAction<Omit<LastRead, "updatedAt"> | null>) {
      state.lastRead = action.payload
        ? { ...action.payload, updatedAt: Date.now() }
        : null;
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
      if (payload.qari && VALID_QARIS.has(payload.qari)) {
        state.qari = payload.qari;
      }
      if (isValidAyatsPerPage(payload.ayatsPerPage)) {
        state.ayatsPerPage = payload.ayatsPerPage;
      }
      if (payload.lastRead === null) {
        state.lastRead = null;
      } else if (isValidLastRead(payload.lastRead)) {
        state.lastRead = payload.lastRead;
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
  setQari,
  setAyatsPerPage,
  setLastRead,
  hydrateReader,
} = readerSlice.actions;

export default readerSlice.reducer;

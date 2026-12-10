"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { getLastRead, saveLastRead } from "@/lib/reading-storage";
import { hydrateReader } from "@/store/readerSlice";
import { makeStore } from "@/store/store";

const PREFS_KEY = "quran_reader_prefs";

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(() => makeStore());

  useEffect(() => {
    try {
      const savedPrefs = localStorage.getItem(PREFS_KEY);
      const parsedRaw = savedPrefs ? (JSON.parse(savedPrefs) as unknown) : {};
      const parsedPrefs =
        parsedRaw && typeof parsedRaw === "object" && !Array.isArray(parsedRaw)
          ? (parsedRaw as Record<string, unknown>)
          : {};
      const lastRead = getLastRead();
      store.dispatch(hydrateReader({ ...parsedPrefs, lastRead }));
    } catch {
      // Ignore malformed local storage
    }

    const applyTheme = () => {
      const { theme } = store.getState().reader;
      document.documentElement.dataset.theme = theme;
    };
    applyTheme();

    let prevLastRead = store.getState().reader.lastRead;
    const unsubscribe = store.subscribe(() => {
      const {
        theme,
        viewMode,
        fontScale,
        showLatin,
        showTranslation,
        qari,
        ayatsPerPage,
        lastRead,
      } = store.getState().reader;

      document.documentElement.dataset.theme = theme;

      try {
        localStorage.setItem(
          PREFS_KEY,
          JSON.stringify({
            theme,
            viewMode,
            fontScale,
            showLatin,
            showTranslation,
            qari,
            ayatsPerPage,
          })
        );
      } catch {
        // Ignore quota errors
      }

      if (lastRead && lastRead !== prevLastRead) {
        prevLastRead = lastRead;
        saveLastRead({
          suratNomor: lastRead.suratNomor,
          suratNamaLatin: lastRead.suratNamaLatin,
          ayatNomor: lastRead.ayatNomor,
        });
      }
    });

    return unsubscribe;
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}

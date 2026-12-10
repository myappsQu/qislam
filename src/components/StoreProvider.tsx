"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import {
  clearLastRead,
  getBookmarks,
  getLastRead,
  saveBookmarks,
  saveLastRead,
} from "@/lib/reading-storage";
import { hydrateReader } from "@/store/readerSlice";
import { makeStore } from "@/store/store";

const PREFS_KEY = "quran_reader_prefs";

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(() => makeStore());

  useEffect(() => {
    try {
      const savedPrefs = localStorage.getItem(PREFS_KEY);
      const parsedPrefs = savedPrefs ? JSON.parse(savedPrefs) : {};
      const lastRead = getLastRead();
      const bookmarks = getBookmarks();
      store.dispatch(hydrateReader({ ...parsedPrefs, lastRead, bookmarks }));
    } catch {
      // Ignore malformed local storage
    }

    const applyTheme = () => {
      const { theme } = store.getState().reader;
      document.documentElement.dataset.theme = theme;
    };
    applyTheme();

    let prevLastRead = store.getState().reader.lastRead;
    let prevBookmarks = store.getState().reader.bookmarks;
    const unsubscribe = store.subscribe(() => {
      const {
        theme,
        viewMode,
        fontScale,
        showLatin,
        showTranslation,
        showTajweed,
        qari,
        ayatsPerPage,
        keepScreenOn,
        lastRead,
        bookmarks,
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
            showTajweed,
            qari,
            ayatsPerPage,
            keepScreenOn,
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
      } else if (!lastRead && prevLastRead) {
        prevLastRead = null;
        clearLastRead();
      }

      if (bookmarks !== prevBookmarks) {
        prevBookmarks = bookmarks;
        saveBookmarks(bookmarks);
      }
    });

    return unsubscribe;
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}

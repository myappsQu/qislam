"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Lightbulb,
  RefreshCw,
  Search,
} from "lucide-react";
import {
  JUZ_START_PAGES,
  MUSHAF_PAGE_STORAGE_KEY,
  SURAH_START_PAGES,
  TOTAL_MUSHAF_PAGES,
  getMushafPage,
  toArabicIndicNumber,
  type MushafAyah,
  type MushafPageData,
} from "@/lib/mushaf";
import { TAJWEED_RULE_META, parseTajweedText } from "@/lib/tajweed-parser";
import { useWakeLock } from "@/hooks/useWakeLock";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  decreaseFontScale,
  increaseFontScale,
  resetFontScale,
  toggleKeepScreenOn,
  toggleTajweed,
  type FontScale,
} from "@/store/readerSlice";
import TajweedLegend from "./TajweedLegend";
import ThemeSwitcher from "./ThemeSwitcher";

const ARABIC_SIZE_CLASS: Record<FontScale, string> = {
  sm: "text-xl sm:text-2xl",
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl sm:text-4xl",
  xl: "text-4xl sm:text-5xl",
};

const SWIPE_THRESHOLD_PX = 45;

function readSavedMushafPage(): number {
  if (typeof window === "undefined") return 1;
  try {
    const raw = window.localStorage.getItem(MUSHAF_PAGE_STORAGE_KEY);
    const num = Number(raw);
    if (Number.isInteger(num) && num >= 1 && num <= TOTAL_MUSHAF_PAGES) {
      return num;
    }
  } catch {
    // Ignore storage errors
  }
  return 1;
}

function saveMushafPage(page: number): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MUSHAF_PAGE_STORAGE_KEY, String(page));
  } catch {
    // Ignore storage quota errors
  }
}

function stripLeadingBismillah(text: string, surahNumber: number, ayahNumber: number): string {
  if (ayahNumber !== 1 || surahNumber === 1 || surahNumber === 9) {
    return text;
  }
  const bismillahPlain = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  const bismillahUthmani = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
  if (text.startsWith(bismillahPlain)) {
    return text.slice(bismillahPlain.length).trim();
  }
  if (text.startsWith(bismillahUthmani)) {
    return text.slice(bismillahUthmani.length).trim();
  }
  return text;
}

interface MushafClientProps {
  embedded?: boolean;
}

export default function MushafClient({ embedded = false }: MushafClientProps) {
  const dispatch = useAppDispatch();
  const { fontScale, showTajweed, keepScreenOn } = useAppSelector((state) => state.reader);

  useWakeLock(keepScreenOn);

  const [requestedPage, setRequestedPage] = useState<number | null>(null);
  const [pageData, setPageData] = useState<MushafPageData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");
  const [isMemorizeMode, setIsMemorizeMode] = useState(false);
  const [revealedAyahs, setRevealedAyahs] = useState<Set<number>>(() => new Set());
  const [surahQuery, setSurahQuery] = useState("");
  const [isToolbarHidden, setIsToolbarHidden] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const mushafCardRef = useRef<HTMLDivElement | null>(null);

  const matchingSurahs = useMemo(() => {
    const q = surahQuery.trim().toLowerCase();
    if (!q) return [];
    return SURAH_START_PAGES.filter(
      (s) => s.nama.toLowerCase().includes(q) || String(s.nomor) === q
    ).slice(0, 8);
  }, [surahQuery]);

  const activePage = requestedPage ?? pageData?.page ?? 1;

  useEffect(() => {
    const controller = new AbortController();
    const targetPage = requestedPage ?? readSavedMushafPage();

    getMushafPage(targetPage, showTajweed, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setPageData(data);
        setError(null);
        setIsLoading(false);
        saveMushafPage(data.page);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        if (err instanceof Error && err.name === "AbortError") return;
        setError(
          err instanceof Error ? err.message : "Gagal memuat halaman mushaf."
        );
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [requestedPage, showTajweed, reloadNonce]);

  const goToPage = useCallback(
    (nextPage: number) => {
      const clamped = Math.min(TOTAL_MUSHAF_PAGES, Math.max(1, Math.trunc(nextPage)));
      if (clamped === activePage && !error) return;
      setSlideDirection(clamped >= activePage ? "right" : "left");
      setIsLoading(true);
      setError(null);
      setRevealedAyahs(new Set());
      setRequestedPage(clamped);
      mushafCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [activePage, error]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT") return;
      if (event.key === "ArrowRight") {
        goToPage(activePage + 1);
      } else if (event.key === "ArrowLeft") {
        goToPage(activePage - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePage, goToPage]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (deltaX < -SWIPE_THRESHOLD_PX) {
      goToPage(activePage + 1);
    } else if (deltaX > SWIPE_THRESHOLD_PX) {
      goToPage(activePage - 1);
    }
  };

  const toggleRevealAyah = (ayahNumber: number) => {
    setRevealedAyahs((prev) => {
      const next = new Set(prev);
      if (next.has(ayahNumber)) {
        next.delete(ayahNumber);
      } else {
        next.add(ayahNumber);
      }
      return next;
    });
  };

  const groupedBySurah = useMemo(() => {
    if (!pageData) return [];
    const groups: {
      surahNumber: number;
      surahName: string;
      englishName: string;
      startsSurah: boolean;
      ayahs: MushafAyah[];
    }[] = [];

    for (const ayah of pageData.ayahs) {
      const lastGroup = groups[groups.length - 1];
      if (!lastGroup || lastGroup.surahNumber !== ayah.surah.number) {
        groups.push({
          surahNumber: ayah.surah.number,
          surahName: ayah.surah.name,
          englishName: ayah.surah.englishName,
          startsSurah: ayah.numberInSurah === 1,
          ayahs: [ayah],
        });
      } else {
        lastGroup.ayahs.push(ayah);
      }
    }
    return groups;
  }, [pageData]);

  const currentJuz = pageData?.juz ?? 1;
  const ContentWrapper = embedded ? "div" : "main";

  return (
    <div className={embedded ? undefined : "min-h-screen"}>
      {!embedded && (
        <header
          style={{
            backgroundColor: "var(--bg-page)",
            borderColor: "var(--border-subtle)",
          }}
          className="sticky top-0 z-30 border-b"
        >
          <div className="mx-auto flex max-w-[800px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/"
                style={{ color: "var(--text-primary)" }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-80"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Menu</span>
              </Link>
            </div>
            <ThemeSwitcher />
          </div>
        </header>
      )}

      <ContentWrapper
        className={
          embedded
            ? "w-full space-y-4"
            : "mx-auto w-full max-w-[800px] px-4 py-6 sm:px-6 sm:py-8"
        }
      >
        {!isToolbarHidden && (
          <div className="relative mb-3">
          <Search
            style={{ color: "var(--text-muted)" }}
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
          />
          <input
            type="search"
            value={surahQuery}
            onChange={(e) => setSurahQuery(e.target.value)}
            placeholder="Cari surat (mis. Yasin, Al-Mulk, 36)..."
            aria-label="Cari nama surat di Mushaf"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm focus:outline-none"
          />
          {matchingSurahs.length > 0 && (
            <div
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
              }}
              className="absolute left-0 right-0 z-30 mt-1 max-h-56 overflow-y-auto rounded-xl border shadow-lg"
            >
              {matchingSurahs.map((s) => (
                <button
                  key={s.nomor}
                  type="button"
                  onClick={() => {
                    goToPage(s.page);
                    setSurahQuery("");
                  }}
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                  className="flex w-full items-center justify-between border-b px-3.5 py-2 text-left text-xs transition last:border-b-0 hover:opacity-80"
                >
                  <span className="font-medium">
                    {s.nomor}. {s.nama}
                  </span>
                  <span style={{ color: "var(--accent)" }} className="font-semibold">
                    Hal {s.page} →
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
        )}

        <section
          style={{
            backgroundColor: "var(--bg-page)",
            borderColor: "var(--border-subtle)",
          }}
          className="sticky top-[55px] z-20 -mx-4 mb-4 border-b px-4 py-2 sm:-mx-6 sm:px-6"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5 text-xs">
              <span style={{ color: "var(--text-primary)" }} className="font-semibold">
                Juz {currentJuz}
              </span>
              <span style={{ color: "var(--text-muted)" }}>•</span>
              <span style={{ color: "var(--text-primary)" }} className="font-medium">
                Hal {activePage} / {TOTAL_MUSHAF_PAGES}
              </span>
              {isToolbarHidden && (
                <span
                  style={{ color: "var(--text-muted)" }}
                  className="hidden truncate text-[11px] sm:inline"
                >
                  • Ketuk Tampilkan untuk ubah Juz/Halaman/Tajwid
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsToolbarHidden((prev) => !prev)}
              aria-expanded={!isToolbarHidden}
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition hover:opacity-85"
            >
              {isToolbarHidden ? (
                <>
                  <span>Tampilkan Kontrol</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <span>Sembunyikan</span>
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>

          {!isToolbarHidden && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <select
                aria-label="Pilih Juz"
                value={currentJuz}
                onChange={(e) => {
                  const selected = JUZ_START_PAGES.find(
                    (j) => j.juz === Number(e.target.value)
                  );
                  if (selected) goToPage(selected.page);
                }}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="rounded-lg border px-2.5 py-1.5 text-xs font-medium focus:outline-none"
              >
                {JUZ_START_PAGES.map((j) => (
                  <option key={j.juz} value={j.juz} className="text-stone-900">
                    Juz {j.juz} (Hal {j.page})
                  </option>
                ))}
              </select>

              <select
                aria-label="Pilih Halaman Mushaf"
                value={activePage}
                onChange={(e) => goToPage(Number(e.target.value))}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="rounded-lg border px-2.5 py-1.5 text-xs font-medium focus:outline-none"
              >
                {Array.from({ length: TOTAL_MUSHAF_PAGES }, (_, idx) => idx + 1).map(
                  (p) => (
                    <option key={p} value={p} className="text-stone-900">
                      Hal {p} / {TOTAL_MUSHAF_PAGES}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsMemorizeMode((prev) => !prev);
                  setRevealedAyahs(new Set());
                }}
                aria-pressed={isMemorizeMode}
                style={
                  isMemorizeMode
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : {
                        backgroundColor: "var(--bg-surface)",
                        color: "var(--text-primary)",
                      }
                }
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition"
              >
                {isMemorizeMode ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                <span>Uji Hafalan</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsLoading(true);
                  dispatch(toggleTajweed());
                }}
                aria-pressed={showTajweed}
                style={
                  showTajweed
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : {
                        backgroundColor: "var(--bg-surface)",
                        color: "var(--text-muted)",
                      }
                }
                className="rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition"
              >
                Warna Tajwid
              </button>

              <button
                type="button"
                onClick={() => dispatch(toggleKeepScreenOn())}
                aria-pressed={keepScreenOn}
                title="Cegah layar redup otomatis saat membaca"
                style={
                  keepScreenOn
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                    : {
                        backgroundColor: "var(--bg-surface)",
                        color: "var(--text-muted)",
                      }
                }
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span>Layar Nyala</span>
              </button>

              <div
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
                className="flex items-center rounded-lg border p-0.5"
                role="group"
                aria-label="Ukuran font Arab"
              >
                <button
                  type="button"
                  onClick={() => dispatch(decreaseFontScale())}
                  disabled={fontScale === "sm"}
                  aria-label="Perkecil teks Arab"
                  style={{ color: "var(--text-primary)" }}
                  className="rounded-md px-2 py-1 text-xs font-semibold disabled:opacity-35"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(resetFontScale())}
                  disabled={fontScale === "md"}
                  aria-label="Ukuran teks Arab default"
                  style={{ color: "var(--text-muted)" }}
                  className="rounded-md px-1.5 py-1 text-[11px] font-medium disabled:opacity-35"
                >
                  Default
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(increaseFontScale())}
                  disabled={fontScale === "xl"}
                  aria-label="Perbesar teks Arab"
                  style={{ color: "var(--text-primary)" }}
                  className="rounded-md px-2 py-1 text-xs font-semibold disabled:opacity-35"
                >
                  A+
                </button>
              </div>
            </div>
            </div>
          )}
        </section>

        {isMemorizeMode && (
          <p
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-muted)",
            }}
            className="mb-4 rounded-xl border px-4 py-2.5 text-xs"
          >
            Mode Uji Hafalan aktif: sentuh atau klik ayat yang disamarkan untuk melihat bacaannya.
          </p>
        )}

        {showTajweed && <TajweedLegend />}

        {isLoading && !pageData && (
          <div
            role="status"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border p-8 text-center"
          >
            <BookOpen
              style={{ color: "var(--accent)" }}
              className="mx-auto h-8 w-8 animate-pulse"
            />
            <p style={{ color: "var(--text-muted)" }} className="mt-2 text-xs">
              Memuat halaman {activePage}...
            </p>
          </div>
        )}

        {!isLoading && error && (
          <div
            role="alert"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border p-6 text-center"
          >
            <AlertCircle style={{ color: "var(--accent)" }} className="mx-auto h-8 w-8" />
            <p style={{ color: "var(--text-primary)" }} className="mt-2 text-sm font-semibold">
              {error}
            </p>
            <button
              type="button"
              onClick={() => {
                setIsLoading(true);
                setError(null);
                setReloadNonce((n) => n + 1);
              }}
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Coba Lagi</span>
            </button>
          </div>
        )}

        {!error && pageData && (
          <div
            ref={mushafCardRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className={`scroll-mt-[112px] overflow-hidden rounded-2xl border px-5 py-6 transition-opacity sm:px-8 sm:py-8 ${
              isLoading ? "pointer-events-none opacity-60" : ""
            }`}
          >
            <div
              key={`${pageData.page}-${showTajweed}`}
              className={
                slideDirection === "right"
                  ? "animate-slide-from-right space-y-6"
                  : "animate-slide-from-left space-y-6"
              }
            >
              {groupedBySurah.map((group) => (
                <section key={`${group.surahNumber}-${group.ayahs[0]?.numberInSurah}`}>
                  {group.startsSurah && (
                    <div
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                      }}
                      className="mb-6 rounded-xl border px-4 py-4 text-center"
                    >
                      <p
                        dir="rtl"
                        lang="ar"
                        style={{ color: "var(--text-primary)" }}
                        className="font-arabic text-2xl"
                      >
                        {group.surahName}
                      </p>
                      <p style={{ color: "var(--text-muted)" }} className="text-xs">
                        QS.{" "}
                        {SURAH_START_PAGES.find((s) => s.nomor === group.surahNumber)?.nama ??
                          group.englishName}
                      </p>
                      {group.surahNumber !== 1 && group.surahNumber !== 9 && (
                        <p
                          dir="rtl"
                          lang="ar"
                          style={{ color: "var(--text-primary)" }}
                          className="font-arabic mt-2 text-2xl"
                        >
                          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                        </p>
                      )}
                    </div>
                  )}

                  <div
                    dir="rtl"
                    lang="ar"
                    style={{
                      color: "var(--text-primary)",
                      lineHeight: 2.85,
                      wordSpacing: "0.1em",
                    }}
                    className={`font-arabic pt-1 text-right sm:text-justify ${ARABIC_SIZE_CLASS[fontScale]}`}
                  >
                    {group.ayahs.map((ayah) => {
                      const cleanText = showTajweed
                        ? ayah.text
                        : stripLeadingBismillah(
                            ayah.text,
                            group.surahNumber,
                            ayah.numberInSurah
                          );
                      const isBlurred =
                        isMemorizeMode && !revealedAyahs.has(ayah.number);

                      return (
                        <span
                          key={ayah.number}
                          onClick={
                            isMemorizeMode ? () => toggleRevealAyah(ayah.number) : undefined
                          }
                          className={isMemorizeMode ? "cursor-pointer rounded" : undefined}
                        >
                          <span
                            className={
                              isBlurred
                                ? "blur-sm select-none opacity-45 transition"
                                : "transition"
                            }
                          >
                            {showTajweed
                              ? parseTajweedText(cleanText).map((segment, idx) => {
                                  const meta = segment.ruleCode
                                    ? TAJWEED_RULE_META[segment.ruleCode]
                                    : undefined;
                                  return (
                                    <span
                                      key={idx}
                                      title={meta?.label}
                                      style={meta ? { color: meta.color } : undefined}
                                    >
                                      {segment.text}
                                    </span>
                                  );
                                })
                              : cleanText}
                          </span>{" "}
                          <span
                            style={{ color: "var(--accent)" }}
                            className="mx-1 inline-block text-[0.72em] font-semibold"
                          >
                            ﴿{toArabicIndicNumber(ayah.numberInSurah)}﴾
                          </span>{" "}
                        </span>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => goToPage(activePage - 1)}
            disabled={activePage <= 1}
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2 text-xs font-medium transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-4 sm:py-2.5"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Hal Sebelumnya</span>
          </button>

          <span
            style={{ color: "var(--text-muted)" }}
            className="shrink-0 whitespace-nowrap text-xs font-medium"
          >
            {activePage} / {TOTAL_MUSHAF_PAGES}
          </span>

          <button
            type="button"
            onClick={() => goToPage(activePage + 1)}
            disabled={activePage >= TOTAL_MUSHAF_PAGES}
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2 text-xs font-medium transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-4 sm:py-2.5"
          >
            <span>Hal Berikutnya</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </ContentWrapper>
    </div>
  );
}

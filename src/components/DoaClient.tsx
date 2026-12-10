"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  HandHeart,
  RotateCcw,
  Search,
  Tag,
  X,
} from "lucide-react";
import {
  extractDoaGroups,
  extractDoaTags,
  filterDoas,
  getAllDoa,
  type DoaItem,
} from "@/lib/doa";
import { useAppSelector } from "@/store/hooks";
import type { FontScale } from "@/store/readerSlice";
import ThemeSwitcher from "./ThemeSwitcher";

const ARABIC_SIZE_CLASS: Record<FontScale, string> = {
  sm: "text-2xl leading-[2.3]",
  md: "text-3xl leading-[2.4]",
  lg: "text-4xl leading-[2.5]",
  xl: "text-5xl leading-[2.6]",
};

interface DoaClientProps {
  initialDoas?: DoaItem[];
  initialError?: string | null;
}

export default function DoaClient({ initialDoas, initialError }: DoaClientProps) {
  const hasInitialError = initialError !== undefined && initialError !== null;
  const shouldAutoFetch = initialDoas === undefined && !hasInitialError;

  const fontScale = useAppSelector((state) => state.reader.fontScale);

  const [doas, setDoas] = useState<DoaItem[]>(() => initialDoas ?? []);
  const [isLoading, setIsLoading] = useState<boolean>(() => shouldAutoFetch);
  const [error, setError] = useState<string | null>(() => initialError ?? null);
  const [query, setQuery] = useState("");
  const [selectedGrup, setSelectedGrup] = useState("semua");
  const [selectedTag, setSelectedTag] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const requestSeqRef = useRef(0);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runFetchDoas = useCallback(async (signal: AbortSignal, seq: number) => {
    try {
      const items = await getAllDoa({ signal });
      if (signal.aborted || seq !== requestSeqRef.current) {
        return;
      }
      setDoas(items);
      setError(null);
      setIsLoading(false);
    } catch (err) {
      if (
        signal.aborted ||
        seq !== requestSeqRef.current ||
        (err instanceof DOMException && err.name === "AbortError")
      ) {
        return;
      }
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Terjadi kesalahan saat memuat doa harian.";
      setError(message);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!shouldAutoFetch) {
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const seq = ++requestSeqRef.current;

    void runFetchDoas(controller.signal, seq);

    return () => {
      controller.abort();
    };
  }, [runFetchDoas, shouldAutoFetch]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      if (copyTimeoutRef.current !== null) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleRetry = () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const seq = ++requestSeqRef.current;

    setError(null);
    setIsLoading(true);
    void runFetchDoas(controller.signal, seq);
  };

  const groups = useMemo(() => extractDoaGroups(doas), [doas]);
  const tags = useMemo(() => extractDoaTags(doas), [doas]);

  const filteredDoas = useMemo(
    () =>
      filterDoas(doas, {
        query,
        grup: selectedGrup,
        tag: selectedTag,
      }),
    [doas, query, selectedGrup, selectedTag]
  );

  const hasActiveFilter =
    query.trim() !== "" || selectedGrup !== "semua" || selectedTag !== "";

  const handleResetFilters = () => {
    setQuery("");
    setSelectedGrup("semua");
    setSelectedTag("");
  };

  const handleToggleTag = (tag: string) => {
    setSelectedTag((prev) => (prev === tag ? "" : tag));
  };

  const handleCopyDoa = async (doa: DoaItem) => {
    const formatted = `${doa.nama}\n\n${doa.ar}\n\n${doa.tr}\n\nArtinya:\n${doa.idn}`;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formatted);
      }
    } catch {
      // Clipboard API may be restricted in non-HTTPS or headless contexts
    }

    setCopiedId(doa.id);
    if (copyTimeoutRef.current !== null) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = setTimeout(() => {
      setCopiedId((current) => (current === doa.id ? null : current));
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      <header
        style={{
          backgroundColor: "var(--bg-page)",
          borderColor: "var(--border-subtle)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex max-w-[800px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            style={{ color: "var(--text-primary)" }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Menu Utama</span>
          </Link>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[800px] overflow-x-hidden break-words px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <HandHeart style={{ color: "var(--accent)" }} className="h-5 w-5" />
            <p
              style={{ color: "var(--accent)" }}
              className="text-xs font-semibold uppercase tracking-widest"
            >
              Doa &amp; Dzikir
            </p>
          </div>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Doa-Doa Harian
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="mt-1 text-sm">
            {!isLoading && !error
              ? `Menampilkan ${filteredDoas.length} dari ${doas.length} doa lengkap dengan teks Arab, latin, arti, dan keterangan.`
              : "Kumpulan doa harian lengkap dengan teks Arab, transliterasi latin, terjemahan, dan dalil."}
          </p>
        </div>

        {isLoading && (
          <div role="status" aria-live="polite" className="space-y-4">
            <p style={{ color: "var(--text-muted)" }} className="text-sm font-medium">
              Memuat kumpulan doa harian...
            </p>
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
                className="animate-pulse rounded-2xl border p-6"
              >
                <div
                  style={{ backgroundColor: "var(--bg-surface)" }}
                  className="mb-3 h-5 w-32 rounded-md"
                />
                <div
                  style={{ backgroundColor: "var(--bg-surface)" }}
                  className="mb-5 h-6 w-2/3 rounded-md"
                />
                <div
                  style={{ backgroundColor: "var(--bg-surface)" }}
                  className="mb-4 ml-auto h-9 w-4/5 rounded-md"
                />
                <div
                  style={{ backgroundColor: "var(--bg-surface)" }}
                  className="h-4 w-full rounded-md"
                />
              </div>
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div
            role="alert"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
            }}
            className="rounded-2xl border p-6 text-center sm:p-8"
          >
            <AlertCircle style={{ color: "var(--accent)" }} className="mx-auto mb-3 h-9 w-9" />
            <h2 style={{ color: "var(--text-primary)" }} className="text-base font-semibold">
              Gagal Memuat Doa Harian
            </h2>
            <p style={{ color: "var(--text-muted)" }} className="mt-1.5 text-sm">
              {error}
            </p>
            <button
              type="button"
              onClick={handleRetry}
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Coba Lagi</span>
            </button>
          </div>
        )}

        {!isLoading && !error && (
          <div className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  style={{ color: "var(--text-muted)" }}
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari doa (mis. tidur, makan, perjalanan)..."
                  aria-label="Cari doa"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                  className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter grup doa"
                value={selectedGrup}
                onChange={(e) => setSelectedGrup(e.target.value)}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none sm:w-64"
              >
                <option
                  value="semua"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    color: "var(--text-primary)",
                  }}
                >
                  Semua Grup
                </option>
                {groups.map((grup) => (
                  <option
                    key={grup}
                    value={grup}
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {grup}
                  </option>
                ))}
              </select>
            </div>

            {(tags.length > 0 || selectedTag || hasActiveFilter) && (
              <div className="space-y-2.5">
                {selectedTag && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span style={{ color: "var(--text-muted)" }} className="text-xs font-medium">
                      Tag aktif:
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedTag("")}
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-contrast)",
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition hover:opacity-90"
                    >
                      <Tag className="h-3 w-3" />
                      <span>#{selectedTag}</span>
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5" aria-label="Filter tag doa">
                    {tags.map((tag) => {
                      const active = selectedTag === tag;
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleToggleTag(tag)}
                          aria-pressed={active}
                          style={
                            active
                              ? {
                                  backgroundColor: "var(--accent)",
                                  color: "var(--accent-contrast)",
                                  borderColor: "var(--accent)",
                                }
                              : {
                                  backgroundColor: "var(--bg-surface)",
                                  color: "var(--text-muted)",
                                  borderColor: "var(--border-subtle)",
                                }
                          }
                          className="rounded-full border px-2.5 py-1 text-xs font-medium transition hover:opacity-90"
                        >
                          #{tag}
                        </button>
                      );
                    })}

                    {hasActiveFilter && (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: "var(--accent)",
                          backgroundColor: "var(--bg-card)",
                        }}
                        className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition hover:opacity-85"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset Filter</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {filteredDoas.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
                className="rounded-2xl border border-dashed p-10 text-center"
              >
                <p style={{ color: "var(--text-muted)" }} className="text-sm">
                  Tidak ada doa yang sesuai dengan pencarian atau filter yang dipilih.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Filter</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredDoas.map((doa) => {
                  const isCopied = copiedId === doa.id;
                  return (
                    <article
                      key={doa.id}
                      style={{
                        backgroundColor: "var(--bg-card)",
                        borderColor: "var(--border-subtle)",
                      }}
                      className="rounded-2xl border p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          {doa.grup && (
                            <span
                              style={{
                                backgroundColor: "var(--bg-surface)",
                                color: "var(--accent)",
                              }}
                              className="inline-block rounded-md px-2.5 py-0.5 text-[11px] font-semibold"
                            >
                              {doa.grup}
                            </span>
                          )}
                          <h2
                            style={{ color: "var(--text-primary)" }}
                            className="mt-2 text-base font-bold sm:text-lg"
                          >
                            {doa.nama}
                          </h2>
                        </div>

                        <button
                          type="button"
                          onClick={() => void handleCopyDoa(doa)}
                          aria-label={`Salin ${doa.nama}`}
                          style={
                            isCopied
                              ? {
                                  backgroundColor: "var(--accent)",
                                  color: "var(--accent-contrast)",
                                  borderColor: "var(--accent)",
                                }
                              : {
                                  backgroundColor: "var(--bg-surface)",
                                  color: "var(--text-primary)",
                                  borderColor: "var(--border-subtle)",
                                }
                          }
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-90"
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>{isCopied ? "Tersalin" : "Salin"}</span>
                        </button>
                      </div>

                      <p
                        dir="rtl"
                        lang="ar"
                        style={{ color: "var(--text-primary)" }}
                        className={`font-arabic mt-5 text-right ${ARABIC_SIZE_CLASS[fontScale]}`}
                      >
                        {doa.ar}
                      </p>

                      {doa.tr && (
                        <p
                          style={{ color: "var(--accent)" }}
                          className="mt-4 text-sm font-medium leading-relaxed"
                        >
                          {doa.tr}
                        </p>
                      )}

                      {doa.idn && (
                        <p
                          style={{ color: "var(--text-muted)" }}
                          className="mt-2 text-sm leading-relaxed"
                        >
                          {doa.idn}
                        </p>
                      )}

                      {Array.isArray(doa.tag) && doa.tag.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-1.5">
                          {doa.tag.map((tag) => {
                            const active = selectedTag === tag;
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => handleToggleTag(tag)}
                                style={
                                  active
                                    ? {
                                        backgroundColor: "var(--accent)",
                                        color: "var(--accent-contrast)",
                                        borderColor: "var(--accent)",
                                      }
                                    : {
                                        backgroundColor: "var(--bg-surface)",
                                        color: "var(--text-muted)",
                                        borderColor: "var(--border-subtle)",
                                      }
                                }
                                className="rounded-md border px-2 py-0.5 text-[11px] font-medium transition hover:opacity-85"
                              >
                                #{tag}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {doa.tentang?.trim() && (
                        <details
                          style={{ borderColor: "var(--border-subtle)" }}
                          className="mt-4 border-t pt-3"
                        >
                          <summary
                            style={{ color: "var(--text-primary)" }}
                            className="cursor-pointer select-none text-xs font-semibold transition hover:opacity-80"
                          >
                            Dalil &amp; Keterangan
                          </summary>
                          <p
                            style={{ color: "var(--text-muted)" }}
                            className="mt-2 whitespace-pre-line text-xs leading-relaxed"
                          >
                            {doa.tentang}
                          </p>
                        </details>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

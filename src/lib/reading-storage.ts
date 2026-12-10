export interface LastRead {
  suratNomor: number;
  suratNamaLatin: string;
  ayatNomor: number;
  updatedAt: number;
}

const LAST_READ_KEY = "quran_last_read";
const LAST_READ_EVENT = "quran-last-read-change";

let cachedRaw: string | null | undefined;
let cachedParsed: LastRead | null = null;

export function getLastRead(): LastRead | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LAST_READ_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as LastRead) : null;
    return cachedParsed;
  } catch {
    return null;
  }
}

export function saveLastRead(item: Omit<LastRead, "updatedAt">): void {
  if (typeof window === "undefined") return;
  try {
    const payload: LastRead = { ...item, updatedAt: Date.now() };
    const raw = JSON.stringify(payload);
    localStorage.setItem(LAST_READ_KEY, raw);
    cachedRaw = raw;
    cachedParsed = payload;
    window.dispatchEvent(new Event(LAST_READ_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function subscribeLastRead(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(LAST_READ_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(LAST_READ_EVENT, handler);
  };
}

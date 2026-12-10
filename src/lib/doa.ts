export interface DoaItem {
  id: number;
  grup: string;
  nama: string;
  ar: string;
  tr: string;
  idn: string;
  tentang: string;
  tag: string[];
}

export interface DoaListApiResponse {
  status: string;
  total?: number;
  data: DoaItem[];
}

export interface DoaDetailApiResponse {
  status: string;
  data: DoaItem;
}

const DOA_BASE_URL = "https://equran.id/api/doa";

export async function getAllDoa(options?: {
  grup?: string;
  tag?: string;
  signal?: AbortSignal;
}): Promise<DoaItem[]> {
  const url = new URL(DOA_BASE_URL);
  const grup = options?.grup?.trim();
  const tag = options?.tag?.trim();

  if (grup) {
    url.searchParams.set("grup", grup);
  }
  if (tag) {
    url.searchParams.set("tag", tag);
  }

  const res = await fetch(url.toString(), { signal: options?.signal });
  if (!res.ok) {
    throw new Error(`Gagal memuat daftar doa (${res.status})`);
  }

  const json = (await res.json()) as DoaListApiResponse;
  if (json.status !== "success" || !Array.isArray(json.data)) {
    throw new Error("Format data doa dari server tidak valid");
  }

  return json.data;
}

export async function getDoaById(
  id: number | string,
  signal?: AbortSignal
): Promise<DoaItem> {
  const idStr = String(id).trim();
  if (!idStr) {
    throw new Error("ID doa tidak valid");
  }

  const res = await fetch(`${DOA_BASE_URL}/${encodeURIComponent(idStr)}`, {
    signal,
  });
  if (!res.ok) {
    throw new Error(`Gagal memuat detail doa ${idStr} (${res.status})`);
  }

  const json = (await res.json()) as DoaDetailApiResponse;
  if (json.status !== "success" || !json.data || typeof json.data !== "object") {
    throw new Error(`Data doa ${idStr} tidak ditemukan`);
  }

  return json.data;
}

export function extractDoaGroups(doas: DoaItem[]): string[] {
  const groups = new Set<string>();
  for (const doa of doas) {
    const grup = doa.grup?.trim();
    if (grup) {
      groups.add(grup);
    }
  }
  return Array.from(groups).sort((a, b) => a.localeCompare(b, "id"));
}

export function extractDoaTags(doas: DoaItem[]): string[] {
  const tags = new Set<string>();
  for (const doa of doas) {
    if (!Array.isArray(doa.tag)) continue;
    for (const rawTag of doa.tag) {
      const tag = rawTag.trim();
      if (tag) {
        tags.add(tag);
      }
    }
  }
  return Array.from(tags).sort((a, b) => a.localeCompare(b, "id"));
}

export function filterDoas(
  doas: DoaItem[],
  filters: { query?: string; grup?: string; tag?: string }
): DoaItem[] {
  const query = filters.query?.trim().toLowerCase() ?? "";
  const grup = filters.grup?.trim() ?? "";
  const tag = filters.tag?.trim() ?? "";

  const activeGrup = grup && grup.toLowerCase() !== "semua" ? grup : "";
  const activeTag = tag && tag.toLowerCase() !== "semua" ? tag : "";

  return doas.filter((doa) => {
    if (activeGrup && doa.grup !== activeGrup) {
      return false;
    }

    if (activeTag && (!Array.isArray(doa.tag) || !doa.tag.includes(activeTag))) {
      return false;
    }

    if (!query) {
      return true;
    }

    const inTags =
      Array.isArray(doa.tag) &&
      doa.tag.some((item) => item.toLowerCase().includes(query));

    return (
      doa.nama.toLowerCase().includes(query) ||
      doa.grup.toLowerCase().includes(query) ||
      doa.tr.toLowerCase().includes(query) ||
      doa.idn.toLowerCase().includes(query) ||
      doa.ar.toLowerCase().includes(query) ||
      inTags
    );
  });
}

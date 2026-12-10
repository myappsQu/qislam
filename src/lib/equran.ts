export type QariCode = "01" | "02" | "03" | "04" | "05";

export const QARI_NAMES: Record<QariCode, string> = {
  "01": "Abdullah Al-Juhany",
  "02": "Abdul Muhsin Al-Qasim",
  "03": "Abdurrahman As-Sudais",
  "04": "Ibrahim Al-Dossari",
  "05": "Misyari Rasyid Al-Afasi",
};

export interface SuratSummary {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: "Mekah" | "Madinah" | string;
  arti: string;
  deskripsi: string;
  audioFull: Record<QariCode, string>;
}

export interface Ayat {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
  audio: Record<QariCode, string>;
}

export interface SuratNav {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
}

export interface SuratDetail extends SuratSummary {
  ayat: Ayat[];
  suratSelanjutnya: SuratNav | false;
  suratSebelumnya: SuratNav | false;
}

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

const BASE_URL = "https://equran.id/api/v2";

export async function getAllSurat(): Promise<SuratSummary[]> {
  const res = await fetch(`${BASE_URL}/surat`, {
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    throw new Error(`Gagal memuat daftar surat (${res.status})`);
  }

  const json = (await res.json()) as ApiResponse<SuratSummary[]>;
  return json.data;
}

export async function getSuratById(id: string | number): Promise<SuratDetail> {
  const res = await fetch(`${BASE_URL}/surat/${id}`, {
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    throw new Error(`Gagal memuat surat ${id} (${res.status})`);
  }

  const json = (await res.json()) as ApiResponse<SuratDetail | SuratDetail[]>;
  const detail = Array.isArray(json.data) ? json.data[0] : json.data;
  if (!detail) {
    throw new Error(`Data surat ${id} kosong`);
  }
  return detail;
}

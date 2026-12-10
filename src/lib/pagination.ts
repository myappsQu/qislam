import type { Ayat } from "./equran";

export function paginateAyats(ayats: Ayat[], perPage: number): Ayat[][] {
  if (perPage <= 0) return [ayats];
  const pages: Ayat[][] = [];
  for (let i = 0; i < ayats.length; i += perPage) {
    pages.push(ayats.slice(i, i + perPage));
  }
  return pages;
}

export function findPageIndexForAyat(pages: Ayat[][], ayatNomor: number): number {
  const index = pages.findIndex((page) =>
    page.some((ayat) => ayat.nomorAyat === ayatNomor)
  );
  return index >= 0 ? index : 0;
}

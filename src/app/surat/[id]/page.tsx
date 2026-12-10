import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SuratReaderClient from "@/components/SuratReaderClient";
import { getAllSurat, getSuratById } from "@/lib/equran";

export async function generateStaticParams() {
  return Array.from({ length: 114 }, (_, idx) => ({
    id: String(idx + 1),
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/surat/[id]">): Promise<Metadata> {
  const { id } = await params;
  const num = Number(id);
  if (!Number.isInteger(num) || num < 1 || num > 114) {
    return { title: "Surat Tidak Ditemukan" };
  }

  try {
    const surat = await getSuratById(num);
    return {
      title: `QS. ${surat.namaLatin} (${surat.arti}) - Al-Qur'an Digital`,
      description: `Baca Surat ${surat.namaLatin} (${surat.jumlahAyat} ayat) lengkap dengan teks Arab, latin, terjemahan Indonesia, dan audio murottal.`,
    };
  } catch {
    return { title: `Surat ${num} - Al-Qur'an Digital` };
  }
}

export default async function SuratDetailPage({
  params,
}: PageProps<"/surat/[id]">) {
  const { id } = await params;
  const num = Number(id);

  if (!Number.isInteger(num) || num < 1 || num > 114) {
    notFound();
  }

  const [surat, suratList] = await Promise.all([getSuratById(num), getAllSurat()]);

  return <SuratReaderClient surat={surat} suratList={suratList} />;
}

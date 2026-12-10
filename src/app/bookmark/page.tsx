import type { Metadata } from "next";
import BookmarkClient from "@/components/BookmarkClient";

export const metadata: Metadata = {
  title: "Bookmark Ayat - Al-Qur'an Digital",
  description: "Daftar ayat Al-Qur'an yang disimpan sebagai bookmark.",
};

export default function BookmarkPage() {
  return <BookmarkClient />;
}

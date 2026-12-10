export type TajwidCategory =
  | "nun-mati"
  | "mim-mati"
  | "idgham-lanjutan"
  | "qalqalah-mad";

export interface TajwidRule {
  id: string;
  category: TajwidCategory;
  categoryLabel: string;
  title: string;
  letters: string;
  summary: string;
  howToRead: string;
  exampleArabic: string;
  exampleLatin: string;
  exampleSource: string;
}

export const TAJWID_CATEGORIES: { id: "semua" | TajwidCategory; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "nun-mati", label: "Nun Mati & Tanwin" },
  { id: "mim-mati", label: "Mim Mati" },
  { id: "idgham-lanjutan", label: "Idgham Lanjutan" },
  { id: "qalqalah-mad", label: "Qalqalah & Mad" },
];

export const TAJWID_RULES: TajwidRule[] = [
  {
    id: "idzhar-halqi",
    category: "nun-mati",
    categoryLabel: "Nun Mati & Tanwin",
    title: "Idzhar Halqi",
    letters: "ء هـ ع ح غ خ",
    summary:
      "Nun mati (نْ) atau tanwin (ـً ـٍ ـٌ) bertemu salah satu dari 6 huruf tenggorokan.",
    howToRead: "Dibaca jelas dan terang tanpa dengung.",
    exampleArabic: "مَنْ اٰمَنَ • عَلِيْمٌ حَكِيْمٌ",
    exampleLatin: "Man āmana • 'Alīmun ḥakīm",
    exampleSource: "QS. Al-Baqarah / Umum",
  },
  {
    id: "idgham-bighunnah",
    category: "nun-mati",
    categoryLabel: "Nun Mati & Tanwin",
    title: "Idgham Bighunnah",
    letters: "ي ن م و (يَنْمُو)",
    summary:
      "Nun mati (نْ) atau tanwin bertemu salah satu huruf ي، ن، م، و dalam dua kata terpisah.",
    howToRead: "Meleburkan bunyi nun ke huruf berikutnya disertai dengung (ghunnah) sekitar 2 harakat.",
    exampleArabic: "مَنْ يَّقُوْلُ • هُدًى مِّنْ رَّبِّهِمْ",
    exampleLatin: "May yaqūlu • Hudam mir rabbihim",
    exampleSource: "QS. Al-Baqarah: 8 & 5",
  },
  {
    id: "idgham-bilaghunnah",
    category: "nun-mati",
    categoryLabel: "Nun Mati & Tanwin",
    title: "Idgham Bilaghunnah",
    letters: "ل ر",
    summary:
      "Nun mati (نْ) atau tanwin bertemu huruf Lam (ل) atau Ra (ر).",
    howToRead: "Meleburkan bunyi nun ke huruf ل atau ر secara penuh tanpa dengung.",
    exampleArabic: "مِنْ رَّبِّهِمْ • هُدًى لِّلْمُتَّقِيْنَ",
    exampleLatin: "Mir rabbihim • Hudal lil-muttaqīn",
    exampleSource: "QS. Al-Baqarah: 5 & 2",
  },
  {
    id: "iqlab",
    category: "nun-mati",
    categoryLabel: "Nun Mati & Tanwin",
    title: "Iqlab",
    letters: "ب",
    summary: "Nun mati (نْ) atau tanwin bertemu huruf Ba (ب).",
    howToRead:
      "Bunyi nun diubah menjadi bunyi mim (م) yang disamarkan dengan dengung 2 harakat.",
    exampleArabic: "مِنْ بَعْدِ • سَمِيْعٌ بَصِيْرٌ",
    exampleLatin: "Mim ba'di • Samī'um baṣīr",
    exampleSource: "QS. Al-Baqarah / Umum",
  },
  {
    id: "ikhfa-haqiqi",
    category: "nun-mati",
    categoryLabel: "Nun Mati & Tanwin",
    title: "Ikhfa Haqiqi",
    letters: "ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",
    summary:
      "Nun mati (نْ) atau tanwin bertemu salah satu dari 15 huruf Ikhfa.",
    howToRead:
      "Dibaca samar antara jelas dan dengung, ditahan sekitar 2 harakat.",
    exampleArabic: "مِنْ شَرِّ • اِنْسَانٍ",
    exampleLatin: "Min syarri • Insānin",
    exampleSource: "QS. Al-Falaq: 2 / Umum",
  },
  {
    id: "idgham-mimi",
    category: "mim-mati",
    categoryLabel: "Mim Mati",
    title: "Idgham Mimi (Idgham Syafawi)",
    letters: "م",
    summary: "Mim mati (مْ) bertemu dengan huruf Mim (م) yang berharakat.",
    howToRead: "Dilebur menjadi satu huruf mim bertasydid dengan dengung 2 harakat.",
    exampleArabic: "لَهُمْ مَّغْفِرَةٌ • عَلَيْهِمْ مُّؤْصَدَةٌ",
    exampleLatin: "Lahum magfiratun • 'Alaihim mu'ṣadah",
    exampleSource: "QS. Al-Mulk: 12 / Al-Humazah: 8",
  },
  {
    id: "ikhfa-syafawi",
    category: "mim-mati",
    categoryLabel: "Mim Mati",
    title: "Ikhfa Syafawi",
    letters: "ب",
    summary: "Mim mati (مْ) bertemu dengan huruf Ba (ب).",
    howToRead: "Dibaca samar di bibir disertai dengung 2 harakat.",
    exampleArabic: "تَرْمِيْهِمْ بِحِجَارَةٍ",
    exampleLatin: "Tarmīhim biḥijāratin",
    exampleSource: "QS. Al-Fil: 4",
  },
  {
    id: "idzhar-syafawi",
    category: "mim-mati",
    categoryLabel: "Mim Mati",
    title: "Idzhar Syafawi",
    letters: "Semua huruf hijaiyah selain م dan ب",
    summary: "Mim mati (مْ) bertemu huruf selain Mim (م) dan Ba (ب).",
    howToRead: "Dibaca jelas dengan merapatkan kedua bibir tanpa dengung.",
    exampleArabic: "اَنْعَمْتَ عَلَيْهِمْ • لَكُمْ دِيْنُكُمْ",
    exampleLatin: "An'amta 'alaihim • Lakum dīnukum",
    exampleSource: "QS. Al-Fatihah: 7 / Al-Kafirun: 6",
  },
  {
    id: "idgham-mutamatsilain",
    category: "idgham-lanjutan",
    categoryLabel: "Idgham Lanjutan",
    title: "Idgham Mutamatsilain",
    letters: "Dua huruf sama (makhraj & sifat sama)",
    summary:
      "Huruf mati bertemu huruf yang sama persis di depannya (misal بْ bertemu ب, دْ bertemu د).",
    howToRead: "Huruf pertama dilebur penuh ke huruf kedua seperti bertasydid.",
    exampleArabic: "اِضْرِبْ بِّعَصَاكَ • قَدْ دَّخَلُوْا",
    exampleLatin: "Iḍrib bi'aṣāka • Qad dakhalū",
    exampleSource: "QS. Al-Baqarah: 60 / Al-Maidah: 61",
  },
  {
    id: "idgham-mutajanisain",
    category: "idgham-lanjutan",
    categoryLabel: "Idgham Lanjutan",
    title: "Idgham Mutajanisain",
    letters: "ت د ط • ذ ظ ث • ب م",
    summary:
      "Dua huruf yang makhrajnya (tempat keluarnya) sama namun sifatnya berbeda.",
    howToRead: "Huruf pertama dilebur ke huruf kedua (contoh: دْ bertemu ت dibaca seperti ت).",
    exampleArabic: "قَدْ تَّبَيَّنَ • اِرْكَبْ مَّعَنَا",
    exampleLatin: "Qat tabayyana • Irkam ma'anā",
    exampleSource: "QS. Al-Baqarah: 256 / Hud: 42",
  },
  {
    id: "idgham-mutaqaribain",
    category: "idgham-lanjutan",
    categoryLabel: "Idgham Lanjutan",
    title: "Idgham Mutaqaribain",
    letters: "ق ك • ل ر",
    summary:
      "Dua huruf yang makhraj dan sifatnya saling berdekatan (misal لْ bertemu ر, atau قْ bertemu ك).",
    howToRead: "Huruf pertama dilebur ke huruf kedua.",
    exampleArabic: "وَقُلْ رَّبِّ • اَلَمْ نَخْلُقْكُّمْ",
    exampleLatin: "Wa qur rabbi • Alam nakhlukkum",
    exampleSource: "QS. Thaha: 114 / Al-Mursalat: 20",
  },
  {
    id: "qalqalah",
    category: "qalqalah-mad",
    categoryLabel: "Qalqalah & Mad",
    title: "Qalqalah (Sughra & Kubra)",
    letters: "ق ط ب ج د (قُطْبُ جَدٍ)",
    summary:
      "Huruf ق، ط، ب، ج، د yang berharakat sukun asli (Sughra) atau sukun karena waqaf (Kubra).",
    howToRead:
      "Dibaca memantul; pantulan ringan di tengah kata (Sughra) dan pantulan lebih kuat saat berhenti di akhir ayat (Kubra).",
    exampleArabic: "قُلْ هُوَ اللّٰهُ اَحَدٌ ۚ لَمْ يَلِدْ وَلَمْ يُوْلَدْ",
    exampleLatin: "Qul huwallāhu aḥad(u). Lam yalid wa lam yūlad.",
    exampleSource: "QS. Al-Ikhlas: 1–3",
  },
  {
    id: "mad-thabii",
    category: "qalqalah-mad",
    categoryLabel: "Qalqalah & Mad",
    title: "Mad Thabi'i (Mad Asli)",
    letters: "ا (setelah fathah) • وْ (setelah dhammah) • يْ (setelah kasrah)",
    summary: "Pemanjangan suara dasar ketika tidak bertemu hamzah atau sukun.",
    howToRead: "Dibaca panjang tepat 2 harakat (1 alif).",
    exampleArabic: "مٰلِكِ • يَقُوْلُ • الرَّحِيْمِ",
    exampleLatin: "Māliki • Yaqūlu • Ar-raḥīm",
    exampleSource: "QS. Al-Fatihah",
  },
];

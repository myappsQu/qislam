export type TuntunanCategory = "wudhu" | "niat" | "gerakan" | "setelah-sholat";

export interface TuntunanItem {
  id: number;
  category: TuntunanCategory;
  categoryLabel: string;
  title: string;
  stepNote: string;
  arabic: string;
  latin: string;
  translation: string;
}

export const TUNTUNAN_CATEGORIES: { id: "semua" | TuntunanCategory; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "wudhu", label: "Wudhu" },
  { id: "niat", label: "Niat Sholat" },
  { id: "gerakan", label: "Gerakan & Bacaan" },
  { id: "setelah-sholat", label: "Setelah Sholat" },
];

export const TUNTUNAN_ITEMS: TuntunanItem[] = [
  {
    id: 1,
    category: "wudhu",
    categoryLabel: "Wudhu",
    title: "Niat Wudhu",
    stepNote: "Dibaca di dalam hati atau dilafalkan sebelum membasuh wajah saat berwudhu.",
    arabic:
      "نَوَيْتُ الْوُضُوْءَ لِرَفْعِ الْحَدَثِ الْاَصْغَرِ فَرْضًا لِلّٰهِ تَعَالٰى",
    latin:
      "Nawaitul-wuḍū'a liraf'il-ḥadaṡil-aṣgari farḍan lillāhi ta'ālā.",
    translation:
      "Saya niat berwudhu untuk menghilangkan hadas kecil fardhu karena Allah Ta'ala.",
  },
  {
    id: 2,
    category: "wudhu",
    categoryLabel: "Wudhu",
    title: "Doa Setelah Wudhu",
    stepNote: "Dibaca setelah selesai berwudhu sambil menghadap kiblat.",
    arabic:
      "اَشْهَدُ اَنْ لَا اِلٰهَ اِلَّا اللّٰهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ وَاَشْهَدُ اَنَّ مُحَمَّدًا عَبْدُهٗ وَرَسُوْلُهٗ ۝ اَللّٰهُمَّ اجْعَلْنِيْ مِنَ التَّوَّابِيْنَ وَاجْعَلْنِيْ مِنَ الْمُتَطَهِّرِيْنَ",
    latin:
      "Asyhadu allā ilāha illallāhu waḥdahū lā syarīka lah, wa asyhadu anna Muḥammadan 'abduhū wa rasūluh. Allāhummaj'alnī minat-tawwābīna waj'alnī minal-mutaṭahhirīn.",
    translation:
      "Aku bersaksi tiada tuhan selain Allah Yang Maha Esa tiada sekutu bagi-Nya, dan aku bersaksi bahwa Nabi Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk orang-orang yang bertobat dan orang-orang yang menyucikan diri.",
  },
  {
    id: 3,
    category: "niat",
    categoryLabel: "Niat Sholat",
    title: "Niat Sholat Subuh (2 Rakaat)",
    stepNote: "Diniatkan di dalam hati bersamaan dengan Takbiratul Ihram (tambahkan ma'mūman/imāman jika berjamaah).",
    arabic:
      "اُصَلِّيْ فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً لِلّٰهِ تَعَالٰى",
    latin:
      "Uṣallī farḍaṣ-ṣubḥi rak'ataini mustaqbilal-qiblati adā'an lillāhi ta'ālā.",
    translation:
      "Aku berniat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta'ala.",
  },
  {
    id: 4,
    category: "niat",
    categoryLabel: "Niat Sholat",
    title: "Niat Sholat Dzuhur (4 Rakaat)",
    stepNote: "Diniatkan di dalam hati bersamaan dengan Takbiratul Ihram.",
    arabic:
      "اُصَلِّيْ فَرْضَ الظُّهْرِ اَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً لِلّٰهِ تَعَالٰى",
    latin:
      "Uṣallī farḍaẓ-ẓuhri arba'a raka'ātin mustaqbilal-qiblati adā'an lillāhi ta'ālā.",
    translation:
      "Aku berniat sholat fardhu Dzuhur empat rakaat menghadap kiblat karena Allah Ta'ala.",
  },
  {
    id: 5,
    category: "niat",
    categoryLabel: "Niat Sholat",
    title: "Niat Sholat Ashar (4 Rakaat)",
    stepNote: "Diniatkan di dalam hati bersamaan dengan Takbiratul Ihram.",
    arabic:
      "اُصَلِّيْ فَرْضَ الْعَصْرِ اَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً لِلّٰهِ تَعَالٰى",
    latin:
      "Uṣallī farḍal-'aṣri arba'a raka'ātin mustaqbilal-qiblati adā'an lillāhi ta'ālā.",
    translation:
      "Aku berniat sholat fardhu Ashar empat rakaat menghadap kiblat karena Allah Ta'ala.",
  },
  {
    id: 6,
    category: "niat",
    categoryLabel: "Niat Sholat",
    title: "Niat Sholat Maghrib (3 Rakaat)",
    stepNote: "Diniatkan di dalam hati bersamaan dengan Takbiratul Ihram.",
    arabic:
      "اُصَلِّيْ فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً لِلّٰهِ تَعَالٰى",
    latin:
      "Uṣallī farḍal-magribi ṡalāṡa raka'ātin mustaqbilal-qiblati adā'an lillāhi ta'ālā.",
    translation:
      "Aku berniat sholat fardhu Maghrib tiga rakaat menghadap kiblat karena Allah Ta'ala.",
  },
  {
    id: 7,
    category: "niat",
    categoryLabel: "Niat Sholat",
    title: "Niat Sholat Isya (4 Rakaat)",
    stepNote: "Diniatkan di dalam hati bersamaan dengan Takbiratul Ihram.",
    arabic:
      "اُصَلِّيْ فَرْضَ الْعِشَاءِ اَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً لِلّٰهِ تَعَالٰى",
    latin:
      "Uṣallī farḍal-'isyā'i arba'a raka'ātin mustaqbilal-qiblati adā'an lillāhi ta'ālā.",
    translation:
      "Aku berniat sholat fardhu Isya empat rakaat menghadap kiblat karena Allah Ta'ala.",
  },
  {
    id: 8,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Takbiratul Ihram & Doa Iftitah (Pilihan 1)",
    stepNote: "Angkat kedua tangan sejajar bahu atau telinga, ucapkan Allāhu Akbar, lalu bersedekap dan baca salah satu doa iftitah.",
    arabic:
      "اَللهُ اَكْبَرُ ۝ اَللّٰهُمَّ بَاعِدْ بَيْنِيْ وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اَللّٰهُمَّ نَقِّنِيْ مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْاَبْيَضُ مِنَ الدَّنَسِ، اَللّٰهُمَّ اغْسِلْ خَطَايَايَ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ",
    latin:
      "Allāhu akbar. Allāhumma bā'id bainī wa baina khaṭāyāya kamā bā'adta bainal-masyriqi wal-magrib. Allāhumma naqqinī minal-khaṭāyā kamā yunaqqaṡ-ṡaubul-abyaḍu minad-danas. Allāhummagsil khaṭāyāya bil-mā'i waṡ-ṡalji wal-barad.",
    translation:
      "Allah Mahabesar. Ya Allah, jauhkanlah antara aku dan kesalahan-kesalahanku sebagaimana Engkau menjauhkan antara timur dan barat. Ya Allah, bersihkanlah aku dari kesalahan sebagaimana kain putih dibersihkan dari kotoran. Ya Allah, cucilah kesalahan-kesalahanku dengan air, salju, dan embun.",
  },
  {
    id: 9,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Doa Iftitah (Pilihan 2)",
    stepNote: "Alternatif bacaan doa iftitah setelah Takbiratul Ihram.",
    arabic:
      "اَللّٰهُ اَكْبَرُ كَبِيْرًا وَالْحَمْدُ لِلّٰهِ كَثِيْرًا وَسُبْحَانَ اللّٰهِ بُكْرَةً وَاَصِيْلًا ۝ اِنِّيْ وَجَّهْتُ وَجْهِيَ لِلَّذِيْ فَطَرَ السَّمٰوٰتِ وَالْاَرْضَ حَنِيْفًا مُسْلِمًا وَمَا اَنَا مِنَ الْمُشْرِكِيْنَ",
    latin:
      "Allāhu akbar kabīrā wal-ḥamdu lillāhi kaṡīrā wa subḥānallāhi bukrataw wa aṣīlā. Innī wajjahtu wajhiya lillażī faṭaras-samāwāti wal-arḍa ḥanīfam muslimaw wa mā ana minal-musyrikīn.",
    translation:
      "Allah Mahabesar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, dan Mahasuci Allah di waktu pagi dan petang. Sesungguhnya aku menghadapkan wajahku kepada Tuhan yang menciptakan langit dan bumi dengan lurus dan berserah diri, dan aku bukanlah termasuk orang-orang musyrik.",
  },
  {
    id: 10,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Bacaan Ruku'",
    stepNote: "Membungkuk hingga punggung lurus, kedua tangan memegang lutut, lalu baca tasbih ruku' (3x).",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهٖ",
    latin: "Subḥāna rabbiyal-'aẓīmi wa biḥamdih.",
    translation: "Mahasuci Tuhanku Yang Mahaagung dan dengan memuji-Nya.",
  },
  {
    id: 11,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Bacaan I'tidal (Bangkit dari Ruku')",
    stepNote: "Bangkit berdiri tegak sambil mengangkat kedua tangan, lalu baca bacaan i'tidal.",
    arabic:
      "سَمِعَ اللّٰهُ لِمَنْ حَمِدَهٗ ۝ رَبَّنَا وَلَكَ الْحَمْدُ مِلْءُ السَّمٰوٰتِ وَمِلْءُ الْاَرْضِ وَمِلْءُ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ",
    latin:
      "Sami'allāhu liman ḥamidah. Rabbanā wa lakal-ḥamdu mil'us-samāwāti wa mil'ul-arḍi wa mil'u mā syi'ta min syai'in ba'd.",
    translation:
      "Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu segala puji sepenuh langit dan bumi, serta sepenuh apa saja yang Engkau kehendaki setelah itu.",
  },
  {
    id: 12,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Doa Qunut Subuh (Opsional)",
    stepNote: "Dibaca saat i'tidal rakaat kedua sholat Subuh bagi yang mengamalkannya.",
    arabic:
      "اَللّٰهُمَّ اهْدِنِيْ فِيْمَنْ هَدَيْتَ، وَعَافِنِيْ فِيْمَنْ عَافَيْتَ، وَتَوَلَّنِيْ فِيْمَنْ تَوَلَّيْتَ، وَبَارِكْ لِيْ فِيْمَا اَعْطَيْتَ، وَقِنِيْ شَرَّ مَا قَضَيْتَ",
    latin:
      "Allāhummahdinī fīman hadait, wa 'āfinī fīman 'āfait, wa tawallanī fīman tawallait, wa bārik lī fīmā a'ṭait, wa qinī syarra mā qaḍait.",
    translation:
      "Ya Allah, berilah aku petunjuk sebagaimana orang yang Engkau beri petunjuk, berilah aku kesehatan sebagaimana orang yang Engkau beri kesehatan, pimpinlah aku sebagaimana orang yang Engkau pimpin, berkahilah apa yang Engkau berikan kepadaku, dan lindungilah aku dari keburukan yang telah Engkau tetapkan.",
  },
  {
    id: 13,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Bacaan Sujud",
    stepNote: "Sujud dengan 7 anggota badan (dahi+hidung, dua telapak tangan, dua lutut, ujung jari dua kaki), baca tasbih sujud (3x).",
    arabic: "سُبْحَانَ رَبِّيَ الْاَعْلٰى وَبِحَمْدِهٖ",
    latin: "Subḥāna rabbiyal-a'lā wa biḥamdih.",
    translation: "Mahasuci Tuhanku Yang Mahatinggi dan dengan memuji-Nya.",
  },
  {
    id: 14,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Duduk di Antara Dua Sujud",
    stepNote: "Duduk iftirasy dengan tenang di antara dua sujud dan membaca doa berikut.",
    arabic:
      "رَبِّ اغْفِرْ لِيْ وَارْحَمْنِيْ وَاجْبُرْنِيْ وَارْفَعْنِيْ وَارْزُقْنِيْ وَاهْدِنِيْ وَعَافِنِيْ وَاعْفُ عَنِّيْ",
    latin:
      "Rabbigfir lī warḥamnī wajburnī warfa'nī warzuqnī wahdinī wa 'āfinī wa'fu 'annī.",
    translation:
      "Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah kekuranganku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, sehatkanlah aku, dan maafkanlah aku.",
  },
  {
    id: 15,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Tasyahud Awal & Akhir",
    stepNote: "Duduk tasyahud (iftirasy pada tasyahud awal, tawarruk pada tasyahud akhir) sambil mengacungkan jari telunjuk kanan.",
    arabic:
      "اَلتَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّٰهِ ۝ اَلسَّلَامُ عَلَيْكَ اَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهٗ ۝ اَلسَّلَامُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِيْنَ ۝ اَشْهَدُ اَنْ لَا اِلٰهَ اِلَّا اللّٰهُ وَاَشْهَدُ اَنَّ مُحَمَّدًا رَسُوْلُ اللّٰهِ ۝ اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى اٰلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلٰى اِبْرَاهِيْمَ وَعَلٰى اٰلِ اِبْرَاهِيْمَ، وَبَارِكْ عَلٰى مُحَمَّدٍ وَعَلٰى اٰلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلٰى اِبْرَاهِيْمَ وَعَلٰى اٰلِ اِبْرَاهِيْمَ، فِى الْعَالَمِيْنَ اِنَّكَ حَمِيْدٌ مَجِيْدٌ",
    latin:
      "At-taḥiyyātul-mubārakātuṣ-ṣalawātuṭ-ṭayyibātu lillāh. As-salāmu 'alaika ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh. As-salāmu 'alainā wa 'alā 'ibādillāhiṣ-ṣāliḥīn. Asyhadu allā ilāha illallāhu wa asyhadu anna Muḥammadar-rasūlullāh. Allāhumma ṣalli 'alā Muḥammadin wa 'alā āli Muḥammad, kamā ṣallaita 'alā Ibrāhīma wa 'alā āli Ibrāhīm, wa bārik 'alā Muḥammadin wa 'alā āli Muḥammad, kamā bārakta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, fil-'ālamīna innaka ḥamīdum majīd.",
    translation:
      "Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tercurah kepadamu wahai Nabi. Semoga keselamatan tercurah kepada kami dan hamba-hamba Allah yang saleh. Aku bersaksi tiada tuhan selain Allah dan Nabi Muhammad adalah utusan Allah. Ya Allah, limpahkanlah shalawat dan keberkahan kepada Nabi Muhammad dan keluarganya sebagaimana Engkau limpahkan kepada Nabi Ibrahim dan keluarganya.",
  },
  {
    id: 16,
    category: "gerakan",
    categoryLabel: "Gerakan & Bacaan",
    title: "Salam (Penutup Sholat)",
    stepNote: "Menoleh ke kanan lalu ke kiri hingga pipi terlihat dari belakang sambil mengucapkan salam.",
    arabic: "اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ",
    latin: "As-salāmu 'alaikum wa raḥmatullāh.",
    translation: "Semoga keselamatan dan rahmat Allah tercurah kepada kalian.",
  },
  {
    id: 17,
    category: "setelah-sholat",
    categoryLabel: "Setelah Sholat",
    title: "Dzikir Setelah Sholat",
    stepNote: "Dibaca setelah salam: Istighfar (3x), doa keselamatan, lalu Tasbih, Tahmid, dan Takbir masing-masing 33x.",
    arabic:
      "اَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ (٣×) ۝ اَللّٰهُمَّ اَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْاِكْرَامِ ۝ سُبْحَانَ اللّٰهِ (٣٣×) ۝ اَلْحَمْدُ لِلّٰهِ (٣٣×) ۝ اَللّٰهُ اَكْبَرُ (٣٣×)",
    latin:
      "Astaghfirullāhal-'aẓīm (3x). Allāhumma antas-salāmu wa minkas-salām, tabārakta yā żal-jalāli wal-ikrām. Subḥānallāh (33x), Alḥamdulillāh (33x), Allāhu akbar (33x).",
    translation:
      "Aku memohon ampun kepada Allah Yang Mahaagung (3x). Ya Allah, Engkaulah sumber keselamatan dan dari-Mu keselamatan, Mahasuci Engkau wahai Pemilik keagungan dan kemuliaan. Mahasuci Allah (33x), Segala puji bagi Allah (33x), Allah Mahabesar (33x).",
  },
];

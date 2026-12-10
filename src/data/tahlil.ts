export interface TahlilItem {
  id: number;
  title: string;
  repeat?: string;
  arabic: string;
  latin: string;
  translation: string;
}

export const TAHLIL_ITEMS: TahlilItem[] = [
  {
    id: 1,
    title: "Pengantar Al-Fatihah",
    arabic:
      "اِلٰى حَضْرَةِ النَّبِيِّ الْمُصْطَفٰى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَاٰلِهٖ وَاَزْوَاجِهٖ وَاَوْلَادِهٖ وَذُرِّيَّاتِهٖ، اَلْفَاتِحَةُ",
    latin:
      "Ilā ḥaḍratin-nabiyyil-muṣṭafā sayyidinā Muḥammadin ṣallallāhu 'alaihi wa sallama wa ālihī wa azwājihī wa aulādihī wa żurriyyātihī, Al-Fātiḥah.",
    translation:
      "Kepada hadirat Nabi Muhammad SAW yang terpilih, beserta keluarga, istri-istri, anak-anak, dan keturunannya, Al-Fatihah.",
  },
  {
    id: 2,
    title: "Surat Al-Ikhlas",
    repeat: "3x",
    arabic:
      "قُلْ هُوَ اللّٰهُ اَحَدٌ ۚ اَللّٰهُ الصَّمَدُ ۚ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۙ وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ ࣖ",
    latin:
      "Qul huwallāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakul lahū kufuwan aḥad.",
    translation:
      "Katakanlah (Muhammad): Dialah Allah, Yang Maha Esa. Allah tempat meminta segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.",
  },
  {
    id: 3,
    title: "Tahlil & Takbir",
    arabic: "لَا اِلٰهَ اِلَّا اللّٰهُ وَاللّٰهُ اَكْبَرُ وَلِلّٰهِ الْحَمْدُ",
    latin: "Lā ilāha illallāhu wallāhu akbar wa lillāhil-ḥamd.",
    translation:
      "Tiada tuhan selain Allah, Allah Mahabesar, dan segala puji hanya bagi Allah.",
  },
  {
    id: 4,
    title: "Surat Al-Falaq",
    arabic:
      "قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِ ۙ مِنْ شَرِّ مَا خَلَقَ ۙ وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ ۙ وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِ ۙ وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ࣖ",
    latin:
      "Qul a'ūżu birabbil-falaq. Min syarri mā khalaq. Wa min syarri gāsiqin iżā waqab. Wa min syarrin-naffāṡāti fil-'uqad. Wa min syarri ḥāsidin iżā ḥasad.",
    translation:
      "Katakanlah: Aku berlindung kepada Tuhan yang menguasai subuh, dari kejahatan makhluk-Nya, dari kejahatan malam apabila telah gelap gulita, dari kejahatan penyihir yang meniup pada buhul-buhulnya, dan dari kejahatan orang yang dengki apabila ia dengki.",
  },
  {
    id: 5,
    title: "Surat An-Nas",
    arabic:
      "قُلْ اَعُوْذُ بِرَبِّ النَّاسِ ۙ مَلِكِ النَّاسِ ۙ اِلٰهِ النَّاسِ ۙ مِنْ شَرِّ الْوَسْوَاسِ ۙ الْخَنَّاسِ ۖ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ ۙ مِنَ الْجِنَّةِ وَالنَّاسِ ࣖ",
    latin:
      "Qul a'ūżu birabbin-nās. Malikin-nās. Ilāhin-nās. Min syarril-waswāsil-khannās. Allażī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.",
    translation:
      "Katakanlah: Aku berlindung kepada Tuhan manusia, Raja manusia, Sembahan manusia, dari kejahatan bisikan setan yang bersembunyi, yang membisikkan kejahatan ke dalam dada manusia, dari golongan jin dan manusia.",
  },
  {
    id: 6,
    title: "Ayat Kursi (Al-Baqarah: 255)",
    arabic:
      "اَللّٰهُ لَا اِلٰهَ اِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ ۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌ ۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِ ۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗ اِلَّا بِاِذْنِهٖ ۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْ ۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖ اِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَ ۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ",
    latin:
      "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta'khużuhū sinatuw wa lā naum, lahū mā fis-samāwāti wa mā fil-arḍ, man żallażī yasyfa'u 'indahū illā bi'iżnih, ya'lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai'im min 'ilmihī illā bimā syā', wasi'a kursiyyuhus-samāwāti wal-arḍ, wa lā ya'ūduhū ḥifẓuhumā, wa huwal-'aliyyul-'aẓīm.",
    translation:
      "Allah, tidak ada tuhan selain Dia. Yang Mahahidup, Yang terus menerus mengurus makhluk-Nya, tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Tidak ada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Kursi-Nya meliputi langit dan bumi. Dan Dia tidak merasa berat memelihara keduanya, dan Dia Mahatinggi, Mahabesar.",
  },
  {
    id: 7,
    title: "Istighfar",
    repeat: "3x",
    arabic: "اَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ",
    latin: "Astaghfirullāhal-'aẓīm.",
    translation: "Aku memohon ampun kepada Allah Yang Mahaagung.",
  },
  {
    id: 8,
    title: "Kalimat Tahlil",
    repeat: "33x",
    arabic: "لَا اِلٰهَ اِلَّا اللّٰهُ",
    latin: "Lā ilāha illallāh.",
    translation: "Tiada tuhan selain Allah.",
  },
  {
    id: 9,
    title: "Tasbih & Tahmid",
    repeat: "33x",
    arabic: "سُبْحَانَ اللّٰهِ وَبِحَمْدِهٖ سُبْحَانَ اللّٰهِ الْعَظِيْمِ",
    latin: "Subḥānallāhi wa biḥamdihī subḥānallāhil-'aẓīm.",
    translation:
      "Mahasuci Allah dengan memuji-Nya, Mahasuci Allah Yang Mahaagung.",
  },
  {
    id: 10,
    title: "Shalawat Nabi",
    repeat: "3x",
    arabic: "اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَعَلٰى اٰلِ سَيِّدِنَا مُحَمَّدٍ",
    latin:
      "Allāhumma ṣalli 'alā sayyidinā Muḥammadin wa 'alā āli sayyidinā Muḥammad.",
    translation:
      "Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad beserta keluarganya.",
  },
  {
    id: 11,
    title: "Doa Tahlil Penutup",
    arabic:
      "اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ، وَاَكْرِمْ نُزُلَهُمْ وَوَسِّعْ مَدْخَلَهُمْ، وَتَقَبَّلْ مِنَّا وَمِنْهُمْ صَالِحَ الْاَعْمَالِ بِرَحْمَتِكَ يَا اَرْحَمَ الرَّاحِمِيْنَ",
    latin:
      "Allāhummaghfir lahum warḥamhum wa 'āfihim wa'fu 'anhum, wa akrim nuzulahum wa wassi' madkhalahum, wa taqabbal minnā wa minhum ṣāliḥal-a'māli biraḥmatika yā arḥamar-rāḥimīn.",
    translation:
      "Ya Allah, ampunilah mereka, rahmatilah mereka, sejahterakanlah mereka, dan maafkanlah mereka. Muliakanlah tempat tinggal mereka, luaskanlah kubur mereka, serta terimalah amal saleh kami dan mereka dengan rahmat-Mu, wahai Yang Maha Pengasih.",
  },
];

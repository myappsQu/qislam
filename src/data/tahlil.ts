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
    title: "Pengantar & Tawassul (Nabi Muhammad SAW)",
    arabic:
      "اِلٰى حَضْرَةِ النَّبِيِّ الْمُصْطَفٰى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَاٰلِهٖ وَاَزْوَاجِهٖ وَاَوْلَادِهٖ وَذُرِّيَّاتِهٖ، ثُمَّ اِلٰى حَضَرَاتِ اِخْوَانِهٖ مِنَ الْاَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْاَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ، وَاِلٰى جَمِيْعِ اَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ، شَيْءٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ",
    latin:
      "Ilā ḥaḍratin-nabiyyil-muṣṭafā sayyidinā Muḥammadin ṣallallāhu 'alaihi wa sallama wa ālihī wa azwājihī wa aulādihī wa żurriyyātihī, ṡumma ilā ḥaḍarāti ikhwānihī minal-anbiyā'i wal-mursalīna wal-auliyā'i wasy-syuhadā'i waṣ-ṣāliḥīna waṣ-ṣaḥābati wat-tābi'īn, wa ilā jamī'i ahlil-qubūri minal-muslimīna wal-muslimāti wal-mu'minīna wal-mu'mināt, syai'un lillāhi lahumul-Fātiḥah.",
    translation:
      "Kepada hadirat Nabi Muhammad SAW yang terpilih beserta keluarga, istri-istri, anak-anak, dan keturunannya; kemudian kepada para nabi, rasul, wali, syuhada, orang-orang saleh, sahabat, tabi'in, serta seluruh ahli kubur kaum muslimin dan muslimat, mukminin dan mukminat. Al-Fatihah.",
  },
  {
    id: 2,
    title: "Surat Al-Fatihah",
    arabic:
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ ۝ الرَّحْمٰنِ الرَّحِيْمِ ۝ مٰلِكِ يَوْمِ الدِّيْنِ ۝ اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ ۝ اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝ صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ ۙ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ ۝ اٰمِيْنَ",
    latin:
      "Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-'ālamīn. Ar-raḥmānir-raḥīm. Māliki yaumid-dīn. Iyyāka na'budu wa iyyāka nasta'īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭallażīna an'amta 'alaihim ghairil-magḍūbi 'alaihim wa laḍ-ḍāllīn. Āmīn.",
    translation:
      "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam. Yang Maha Pengasih, Maha Penyayang. Pemilik hari pembalasan. Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan. Tunjukilah kami jalan yang lurus, (yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat. Amin.",
  },
  {
    id: 3,
    title: "Surat Al-Ikhlas",
    repeat: "3x",
    arabic:
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ قُلْ هُوَ اللّٰهُ اَحَدٌ ۚ اَللّٰهُ الصَّمَدُ ۚ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۙ وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ ࣖ",
    latin:
      "Bismillāhir-raḥmānir-raḥīm. Qul huwallāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakul lahū kufuwan aḥad.",
    translation:
      "Katakanlah (Muhammad): Dialah Allah, Yang Maha Esa. Allah tempat meminta segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.",
  },
  {
    id: 4,
    title: "Tahlil & Takbir",
    arabic: "لَا اِلٰهَ اِلَّا اللّٰهُ وَاللّٰهُ اَكْبَرُ وَلِلّٰهِ الْحَمْدُ",
    latin: "Lā ilāha illallāhu wallāhu akbar wa lillāhil-ḥamd.",
    translation:
      "Tiada tuhan selain Allah, Allah Mahabesar, dan segala puji hanya bagi Allah.",
  },
  {
    id: 5,
    title: "Surat Al-Falaq",
    arabic:
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِ ۙ مِنْ شَرِّ مَا خَلَقَ ۙ وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ ۙ وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِ ۙ وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ࣖ",
    latin:
      "Bismillāhir-raḥmānir-raḥīm. Qul a'ūżu birabbil-falaq. Min syarri mā khalaq. Wa min syarri gāsiqin iżā waqab. Wa min syarrin-naffāṡāti fil-'uqad. Wa min syarri ḥāsidin iżā ḥasad.",
    translation:
      "Katakanlah: Aku berlindung kepada Tuhan yang menguasai subuh, dari kejahatan makhluk-Nya, dari kejahatan malam apabila telah gelap gulita, dari kejahatan penyihir yang meniup pada buhul-buhulnya, dan dari kejahatan orang yang dengki apabila ia dengki.",
  },
  {
    id: 6,
    title: "Tahlil & Takbir",
    arabic: "لَا اِلٰهَ اِلَّا اللّٰهُ وَاللّٰهُ اَكْبَرُ وَلِلّٰهِ الْحَمْدُ",
    latin: "Lā ilāha illallāhu wallāhu akbar wa lillāhil-ḥamd.",
    translation:
      "Tiada tuhan selain Allah, Allah Mahabesar, dan segala puji hanya bagi Allah.",
  },
  {
    id: 7,
    title: "Surat An-Nas",
    arabic:
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ قُلْ اَعُوْذُ بِرَبِّ النَّاسِ ۙ مَلِكِ النَّاسِ ۙ اِلٰهِ النَّاسِ ۙ مِنْ شَرِّ الْوَسْوَاسِ ۙ الْخَنَّاسِ ۖ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ ۙ مِنَ الْجِنَّةِ وَالنَّاسِ ࣖ",
    latin:
      "Bismillāhir-raḥmānir-raḥīm. Qul a'ūżu birabbin-nās. Malikin-nās. Ilāhin-nās. Min syarril-waswāsil-khannās. Allażī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.",
    translation:
      "Katakanlah: Aku berlindung kepada Tuhan manusia, Raja manusia, Sembahan manusia, dari kejahatan bisikan setan yang bersembunyi, yang membisikkan kejahatan ke dalam dada manusia, dari golongan jin dan manusia.",
  },
  {
    id: 8,
    title: "Tahlil & Takbir",
    arabic: "لَا اِلٰهَ اِلَّا اللّٰهُ وَاللّٰهُ اَكْبَرُ وَلِلّٰهِ الْحَمْدُ",
    latin: "Lā ilāha illallāhu wallāhu akbar wa lillāhil-ḥamd.",
    translation:
      "Tiada tuhan selain Allah, Allah Mahabesar, dan segala puji hanya bagi Allah.",
  },
  {
    id: 9,
    title: "Awal Surat Al-Baqarah (Ayat 1–5)",
    arabic:
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ الۤمّۤ ۚ ذٰلِكَ الْكِتٰبُ لَا رَيْبَ ۛ فِيْهِ ۛ هُدًى لِّلْمُتَّقِيْنَ ۙ الَّذِيْنَ يُؤْمِنُوْنَ بِالْغَيْبِ وَيُقِيْمُوْنَ الصَّلٰوةَ وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُوْنَ ۙ وَالَّذِيْنَ يُؤْمِنُوْنَ بِمَا اُنْزِلَ اِلَيْكَ وَمَا اُنْزِلَ مِنْ قَبْلِكَ ۚ وَبِالْاٰخِرَةِ هُمْ يُوْقِنُوْنَ ۗ اُولٰۤىِٕكَ عَلٰى هُدًى مِّنْ رَّبِّهِمْ ۙ وَاُولٰۤىِٕكَ هُمُ الْمُفْلِحُوْنَ",
    latin:
      "Alif lām mīm. Żālikal-kitābu lā raiba fīh, hudal lil-muttaqīn. Allażīna yu'minūna bil-gaibi wa yuqīmūnaṣ-ṣalāta wa mimmā razaqnāhum yunfiqūn. Wallażīna yu'minūna bimā unzila ilaika wa mā unzila min qablik, wa bil-ākhirati hum yūqinūn. Ulā'ika 'alā hudam mir rabbihim wa ulā'ika humul-mufliḥūn.",
    translation:
      "Alif Lam Mim. Kitab (Al-Qur'an) ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa, (yaitu) mereka yang beriman kepada yang gaib, melaksanakan shalat, dan menginfakkan sebagian rezeki yang Kami berikan kepada mereka, serta beriman kepada (Al-Qur'an) yang diturunkan kepadamu dan kitab-kitab yang diturunkan sebelummu, dan mereka yakin akan adanya akhirat. Merekalah yang mendapat petunjuk dari Tuhannya, dan mereka itulah orang-orang yang beruntung.",
  },
  {
    id: 10,
    title: "Surat Al-Baqarah Ayat 163",
    arabic:
      "وَاِلٰهُكُمْ اِلٰهٌ وَّاحِدٌ ۚ لَا اِلٰهَ اِلَّا هُوَ الرَّحْمٰنُ الرَّحِيْمُ ࣖ",
    latin: "Wa ilāhukum ilāhuw wāḥid, lā ilāha illā huwar-raḥmānur-raḥīm.",
    translation:
      "Dan Tuhan kamu adalah Tuhan Yang Maha Esa, tidak ada tuhan selain Dia, Yang Maha Pengasih, Maha Penyayang.",
  },
  {
    id: 11,
    title: "Ayat Kursi (Al-Baqarah: 255)",
    arabic:
      "اَللّٰهُ لَا اِلٰهَ اِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ ۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌ ۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِ ۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗ اِلَّا بِاِذْنِهٖ ۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْ ۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖ اِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَ ۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ",
    latin:
      "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta'khużuhū sinatuw wa lā naum, lahū mā fis-samāwāti wa mā fil-arḍ, man żallażī yasyfa'u 'indahū illā bi'iżnih, ya'lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai'im min 'ilmihī illā bimā syā', wasi'a kursiyyuhus-samāwāti wal-arḍ, wa lā ya'ūduhū ḥifẓuhumā, wa huwal-'aliyyul-'aẓīm.",
    translation:
      "Allah, tidak ada tuhan selain Dia. Yang Mahahidup, Yang terus menerus mengurus makhluk-Nya, tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Tidak ada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Kursi-Nya meliputi langit dan bumi. Dan Dia tidak merasa berat memelihara keduanya, dan Dia Mahatinggi, Mahabesar.",
  },
  {
    id: 12,
    title: "Akhir Surat Al-Baqarah (Ayat 284–286)",
    arabic:
      "لِلّٰهِ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِ ۗ وَاِنْ تُبْدُوْا مَا فِيْ اَنْفُسِكُمْ اَوْ تُخْفُوْهُ يُحَاسِبْكُمْ بِهِ اللّٰهُ ۗ فَيَغْفِرُ لِمَنْ يَّشَاءُ وَيُعَذِّبُ مَنْ يَّشَاءُ ۗ وَاللّٰهُ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ ۝ اٰمَنَ الرَّسُوْلُ بِمَا اُنْزِلَ اِلَيْهِ مِنْ رَّبِّهٖ وَالْمُؤْمِنُوْنَ ۗ كُلٌّ اٰمَنَ بِاللّٰهِ وَمَلٰۤىِٕكَتِهٖ وَكُتُبِهٖ وَرُسُلِهٖ ۗ لَا نُفَرِّقُ بَيْنَ اَحَدٍ مِّنْ رُّسُلِهٖ ۗ وَقَالُوْا سَمِعْنَا وَاَطَعْنَا غُفْرَانَكَ رَبَّنَا وَاِلَيْكَ الْمَصِيْرُ ۝ لَا يُكَلِّفُ اللّٰهُ نَفْسًا اِلَّا وُسْعَهَا ۗ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا اِنْ نَّسِيْنَا اَوْ اَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا اِصْرًا كَمَا حَمَلْتَهٗ عَلَى الَّذِيْنَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهٖ ۚ وَاعْفُ عَنَّا ۗ وَاغْفِرْ لَنَا ۗ وَارْحَمْنَا ۗ اَنْتَ مَوْلٰىنَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكٰفِرِيْنَ",
    latin:
      "Lillāhi mā fis-samāwāti wa mā fil-arḍ, wa in tubdū mā fī anfusikum au tukhfūhu yuḥāsibkum bihillāh, fayagfiru limay yasyā'u wa yu'ażżibu may yasyā', wallāhu 'alā kulli syai'in qadīr. Āmanar-rasūlu bimā unzila ilaihi mir rabbihī wal-mu'minūn, kullun āmana billāhi wa malā'ikatihī wa kutubihī wa rusulih, lā nufarriqu baina aḥadim mir rusulih, wa qālū sami'nā wa aṭa'nā gufrānaka rabbanā wa ilaikal-maṣīr. Lā yukallifullāhu nafsan illā wus'ahā, lahā mā kasabat wa 'alaihā maktasabat, rabbanā lā tu'ākhiżnā in nasīnā au akhṭa'nā, rabbanā wa lā taḥmil 'alainā iṣran kamā ḥamaltahū 'alallażīna min qablinā, rabbanā wa lā tuḥammilnā mā lā ṭāqata lanā bih, wa'fu 'annā, wagfir lanā, warḥamnā, anta maulānā fanṣurnā 'alal-qaumil-kāfirīn.",
    translation:
      "Milik Allah-lah apa yang ada di langit dan apa yang ada di bumi. Jika kamu nyatakan apa yang ada di dalam hatimu atau kamu sembunyikan, niscaya Allah memperhitungkannya bagimu. Rasul (Muhammad) beriman kepada apa yang diturunkan kepadanya dari Tuhannya, demikian pula orang-orang yang beriman. Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya. Ya Tuhan kami, janganlah Engkau hukum kami jika kami lupa atau salah. Maafkanlah kami, ampunilah kami, dan rahmatilah kami. Engkaulah pelindung kami, maka tolonglah kami menghadapi orang-orang kafir.",
  },
  {
    id: 13,
    title: "Memohon Rahmat & Surat Hud Ayat 73",
    repeat: "3x / 1x",
    arabic:
      "اِرْحَمْنَا يَا اَرْحَمَ الرَّاحِمِيْنَ (٣×) رَحْمَةُ اللّٰهِ وَبَرَكَاتُهٗ عَلَيْكُمْ اَهْلَ الْبَيْتِ اِنَّهٗ حَمِيْدٌ مَّجِيْدٌ",
    latin:
      "Irḥamnā yā arḥamar-rāḥimīn (3x). Raḥmatullāhi wa barakātuhū 'alaikum ahlal-baiti innahū ḥamīdum majīd.",
    translation:
      "Rahmatilah kami, wahai Tuhan Yang Maha Pengasih (3x). Semoga rahmat Allah dan berkah-Nya tercurah kepada kalian, wahai Ahlul Bait. Sesungguhnya Dia Maha Terpuji lagi Mahamulia.",
  },
  {
    id: 14,
    title: "Surat Al-Ahzab Ayat 33",
    arabic:
      "اِنَّمَا يُرِيْدُ اللّٰهُ لِيُذْهِبَ عَنْكُمُ الرِّجْسَ اَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيْرًا",
    latin:
      "Innamā yurīdullāhu liyużhiba 'ankumur-rijsa ahlal-baiti wa yuṭahhirakum taṭhīrā.",
    translation:
      "Sesungguhnya Allah bermaksud hendak menghilangkan dosa dari kamu, wahai Ahlul Bait, dan membersihkan kamu sebersih-bersihnya.",
  },
  {
    id: 15,
    title: "Surat Al-Ahzab Ayat 56 & Shalawat",
    arabic:
      "اِنَّ اللّٰهَ وَمَلٰۤىِٕكَتَهٗ يُصَلُّوْنَ عَلَى النَّبِيِّ ۗ يٰاَيُّهَا الَّذِيْنَ اٰمَنُوْا صَلُّوْا عَلَيْهِ وَسَلِّمُوْا تَسْلِيْمًا ۝ اَللّٰهُمَّ صَلِّ اَفْضَلَ الصَّلَاةِ عَلٰى اَسْعَدِ مَخْلُوْقَاتِكَ نُوْرِ الْهُدٰى سَيِّدِنَا مُحَمَّدٍ وَعَلٰى اٰلِهٖ وَصَحْبِهٖ وَسَلِّمْ",
    latin:
      "Innallāha wa malā'ikatahū yuṣallūna 'alan-nabiyy, yā ayyuhallażīna āmanū ṣallū 'alaihi wa sallimū taslīmā. Allāhumma ṣalli afḍalaṣ-ṣalāti 'alā as'adi makhlūqātika nūril-hudā sayyidinā Muḥammadin wa 'alā ālihī wa ṣaḥbihī wa sallim.",
    translation:
      "Sesungguhnya Allah dan para malaikat-Nya bershalawat untuk Nabi. Wahai orang-orang yang beriman, bershalawatlah kamu untuk Nabi dan ucapkanlah salam dengan penuh penghormatan kepadanya. Ya Allah, limpahkanlah shalawat dan salam yang paling utama kepada makhluk-Mu yang paling mulia, cahaya petunjuk, junjungan kami Nabi Muhammad, beserta keluarga dan sahabatnya.",
  },
  {
    id: 16,
    title: "Hasbunallah & Hauqalah",
    arabic:
      "حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيْلُ ۝ نِعْمَ الْمَوْلٰى وَنِعْمَ النَّصِيْرُ ۝ وَلَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيْمِ",
    latin:
      "Ḥasbunallāhu wa ni'mal-wakīl, ni'mal-maulā wa ni'man-naṣīr, wa lā ḥaula wa lā quwwata illā billāhil-'aliyyil-'aẓīm.",
    translation:
      "Cukuplah Allah menjadi penolong kami dan Allah adalah sebaik-baik pelindung. Dia adalah sebaik-baik pelindung dan sebaik-baik penolong. Tiada daya dan upaya melainkan dengan pertolongan Allah Yang Mahatinggi lagi Mahaagung.",
  },
  {
    id: 17,
    title: "Istighfar",
    repeat: "3x",
    arabic:
      "اَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ الَّذِيْ لَا اِلٰهَ اِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَاَتُوْبُ اِلَيْهِ",
    latin:
      "Astaghfirullāhal-'aẓīmal-lażī lā ilāha illā huwal-ḥayyul-qayyūmu wa atūbu ilaih.",
    translation:
      "Aku memohon ampun kepada Allah Yang Mahaagung, yang tiada tuhan selain Dia, Yang Mahahidup lagi terus-menerus mengurus makhluk-Nya, dan aku bertobat kepada-Nya.",
  },
  {
    id: 18,
    title: "Afdhaludz Dzikri",
    arabic:
      "اَفْضَلُ الذِّكْرِ فَاعْلَمْ اَنَّهٗ: لَا اِلٰهَ اِلَّا اللّٰهُ حَيٌّ مَوْجُوْدٌ ۝ لَا اِلٰهَ اِلَّا اللّٰهُ حَيٌّ مَعْبُوْدٌ ۝ لَا اِلٰهَ اِلَّا اللّٰهُ حَيٌّ بَاقٍ",
    latin:
      "Afḍaluż-żikri fa'lam annahū: Lā ilāha illallāhu ḥayyum maujūd. Lā ilāha illallāhu ḥayyum ma'būd. Lā ilāha illallāhu ḥayyum bāq.",
    translation:
      "Ketahuilah bahwa seutama-utama dzikir adalah: Tiada tuhan selain Allah, Yang Mahahidup lagi Ada; Tiada tuhan selain Allah, Yang Mahahidup lagi Disembah; Tiada tuhan selain Allah, Yang Mahahidup lagi Kekal.",
  },
  {
    id: 19,
    title: "Kalimat Tahlil",
    repeat: "33x",
    arabic: "لَا اِلٰهَ اِلَّا اللّٰهُ",
    latin: "Lā ilāha illallāh.",
    translation: "Tiada tuhan selain Allah.",
  },
  {
    id: 20,
    title: "Syahadat Penutup Dzikir Tahlil",
    arabic:
      "لَا اِلٰهَ اِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ",
    latin: "Lā ilāha illallāhu Muḥammadur-rasūlullāhi ṣallallāhu 'alaihi wa sallam.",
    translation:
      "Tiada tuhan selain Allah, Nabi Muhammad adalah utusan Allah, semoga shalawat dan salam tercurah kepadanya.",
  },
  {
    id: 21,
    title: "Shalawat Nabi",
    repeat: "3x",
    arabic:
      "اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ ۝ اَللّٰهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ",
    latin: "Allāhumma ṣalli 'alā Muḥammad, Allāhumma ṣalli 'alaihi wa sallim.",
    translation:
      "Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad. Ya Allah, limpahkanlah rahmat dan keselamatan kepadanya.",
  },
  {
    id: 22,
    title: "Tasbih & Tahmid",
    repeat: "33x",
    arabic: "سُبْحَانَ اللّٰهِ وَبِحَمْدِهٖ سُبْحَانَ اللّٰهِ الْعَظِيْمِ",
    latin: "Subḥānallāhi wa biḥamdihī subḥānallāhil-'aẓīm.",
    translation:
      "Mahasuci Allah dengan memuji-Nya, Mahasuci Allah Yang Mahaagung.",
  },
  {
    id: 23,
    title: "Shalawat Penutup",
    repeat: "3x",
    arabic:
      "اَللّٰهُمَّ صَلِّ عَلٰى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلٰى اٰلِهٖ وَصَحْبِهٖ وَبَارِكْ وَسَلِّمْ اَجْمَعِيْنَ",
    latin:
      "Allāhumma ṣalli 'alā ḥabībika sayyidinā Muḥammadin wa 'alā ālihī wa ṣaḥbihī wa bārik wa sallim ajma'īn.",
    translation:
      "Ya Allah, limpahkanlah shalawat, keberkahan, dan salam kepada kekasih-Mu, junjungan kami Nabi Muhammad, beserta seluruh keluarga dan sahabatnya.",
  },
  {
    id: 24,
    title: "Surat Al-Fatihah Sebelum Doa",
    arabic:
      "اَلْفَاتِحَةُ — بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ ۝ الرَّحْمٰنِ الرَّحِيْمِ ۝ مٰلِكِ يَوْمِ الدِّيْنِ ۝ اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ ۝ اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝ صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ ۙ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ ۝ اٰمِيْنَ",
    latin:
      "Al-Fātiḥah — Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-'ālamīn...",
    translation: "Membaca Surat Al-Fatihah sebagai pembuka doa tahlil.",
  },
  {
    id: 25,
    title: "Doa Tahlil & Doa Arwah Lengkap",
    arabic:
      "اَعُوْذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ ۝ بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ حَمْدَ الشَّاكِرِيْنَ حَمْدَ النَّاعِمِيْنَ حَمْدًا يُّوَافِيْ نِعَمَهٗ وَيُكَافِئُ مَزِيْدَهٗ ۝ يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ ۝ اَللّٰهُمَّ صَلِّ وَسَلِّمْ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَعَلٰى اٰلِ سَيِّدِنَا مُحَمَّدٍ ۝ اَللّٰهُمَّ تَقَبَّلْ وَاَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ مِنَ الْقُرْاٰنِ الْعَظِيْمِ وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا وَمَا صَلَّيْنَا عَلٰى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً اِلٰى حَضَرَاتِ حَبِيْبِنَا وَشَفِيْعِنَا وَقُرَّةِ اَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ، وَاِلٰى جَمِيْعِ اِخْوَانِهٖ مِنَ الْاَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْاَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَاِلٰى جَمِيْعِ اَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْاَرْضِ اِلٰى مَغَارِبِهَا بَرِّهَا وَبَحْرِهَا خُصُوْصًا اٰبَاءَنَا وَاُمَّهَاتِنَا وَاَجْدَادَنَا وَجَدَّاتِنَا ۝ اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ، وَاَكْرِمْ نُزُلَهُمْ وَوَسِّعْ مَدْخَلَهُمْ، وَتَقَبَّلْ حَسَنَاتِهِمْ وَتَجَاوَزْ عَنْ سَيِّئَاتِهِمْ، وَاَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلٰى اَهْلِ الْقُبُوْرِ مِنْ اَهْلِ لَا اِلٰهَ اِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ ۝ رَبَّنَا اٰتِنَا فِى الدُّنْيَا حَسَنَةً وَّفِى الْاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ ۝ سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ",
    latin:
      "A'ūżu billāhi minasy-syaiṭānir-rajīm. Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-'ālamīn, ḥamdasy-syākirīna ḥamdan-nā'imīn, ḥamday yuwāfī ni'amahū wa yukāfi'u mazīdah. Yā rabbanā lakal-ḥamdu kamā yanbagī lijalāli wajhika wa 'aẓīmi sulṭānik. Allāhumma ṣalli wa sallim 'alā sayyidinā Muḥammadin wa 'alā āli sayyidinā Muḥammad. Allāhumma taqabbal wa auṣil ṡawāba mā qara'nāhu minal-qur'ānil-'aẓīm, wa mā hallalnā wa mā sabbaḥnā wamastagfarnā wa mā ṣallainā 'alā sayyidinā Muḥammadin ṣallallāhu 'alaihi wa sallama hadiyyatan wāṣilatan wa raḥmatan nāzilatan wa barakatan syāmilatan ilā ḥaḍarāti sayyidinā Muḥammadin ṣallallāhu 'alaihi wa sallam, wa ilā jamī'i ikhwānihī minal-anbiyā'i wal-mursalīn, wa ilā jamī'i ahlil-qubūri minal-muslimīna wal-muslimāti wal-mu'minīna wal-mu'mināt, khuṣūṣan ābā'anā wa ummahātinā wa ajdādanā wa jaddātinā. Allāhummaghfir lahum warḥamhum wa 'āfihim wa'fu 'anhum, wa akrim nuzulahum wa wassi' madkhalahum, wa anzilir-raḥmata wal-magfirata 'alā ahlil-qubūri min ahli lā ilāha illallāhu Muḥammadur-rasūlullāh. Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā 'ażāban-nār. Subḥāna rabbika rabbil-'izzati 'ammā yaṣifūn, wa salāmun 'alal-mursalīn, wal-ḥamdu lillāhi rabbil-'ālamīn.",
    translation:
      "Aku berlindung kepada Allah dari godaan setan yang terkutuk. Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan seluruh alam dengan pujian orang-orang yang bersyukur. Ya Allah, terimalah dan sampaikanlah pahala bacaan Al-Qur'an yang agung, tahlil, tasbih, istighfar, dan shalawat yang telah kami baca sebagai hadiah, rahmat, dan berkah kepada junjungan kami Nabi Muhammad SAW, para nabi dan rasul, serta seluruh ahli kubur kaum muslimin dan muslimat, khususnya ayah, ibu, kakek, dan nenek kami. Ya Allah, ampunilah mereka, rahmatilah mereka, sejahterakanlah mereka, maafkanlah mereka, muliakanlah tempat tinggal mereka, dan luaskanlah kubur mereka. Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka. Mahasuci Tuhanmu Yang Mahamulia dari apa yang mereka sifatkan, salam sejahtera bagi para rasul, dan segala puji bagi Allah Tuhan seluruh alam.",
  },
];

export interface SholawatItem {
  id: number;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  virtue?: string;
}

export interface DibaSection {
  id: number;
  title: string;
  subtitle?: string;
  arabic: string;
  latin: string;
  translation: string;
}

export const SHOLAWAT_PILIHAN: SholawatItem[] = [
  {
    id: 1,
    title: "Sholawat Ibrahimiyah",
    virtue: "Sholawat paling utama yang dibaca dalam tasyahud akhir sholat.",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    latin:
      "Allāhumma ṣalli ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā ṣallaita ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm, innaka ḥamīdun majīd. Allāhumma bārik ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā bārakta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm, innaka ḥamīdun majīd.",
    translation:
      "Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarga Nabi Muhammad, sebagaimana Engkau telah melimpahkan rahmat kepada Nabi Ibrahim dan keluarga Nabi Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, berkahilah Nabi Muhammad dan keluarga Nabi Muhammad, sebagaimana Engkau telah memberkahi Nabi Ibrahim dan keluarga Nabi Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.",
  },
  {
    id: 2,
    title: "Sholawat Jibril",
    virtue: "Ringkas dan mudah diamalkan setiap saat untuk meraih rahmat dan kelapangan rezeki.",
    arabic: "صَلَّى اللَّهُ عَلَى مُحَمَّدٍ",
    latin: "Ṣallallāhu ‘alā Muḥammad",
    translation: "Semoga Allah melimpahkan rahmat-Nya kepada Nabi Muhammad.",
  },
  {
    id: 3,
    title: "Sholawat Nariyah (Kamilah)",
    virtue: "Sering dibaca untuk memohon kemudahan urusan dan kelapangan dari kesulitan.",
    arabic:
      "اللَّهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلَى سَيِّدِنَا مُحَمَّدٍ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ وَتَنْفَرِجُ بِهِ الْكُرَبُ وَتُقْضَى بِهِ الْحَوَائِجُ وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِيمِ وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ وَعَلَى آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ",
    latin:
      "Allāhumma ṣalli ṣalātan kāmilatan wa sallim salāman tāmman ‘alā sayyidinā Muḥammadinilladzī tanḥallu bihil-‘uqadu wa tanfariju bihil-kurabu wa tuqḍā bihil-ḥawā’iju wa tunālu bihir-raghā’ibu wa ḥusnul-khawātīmi wa yustasqal-ghamāmu biwajhihil-karīmi wa ‘alā ālihī wa ṣaḥbihī fī kulli lamḥatin wa nafasin bi‘adadi kulli ma‘lūmin lak.",
    translation:
      "Ya Allah, limpahkanlah sholawat yang sempurna dan salam yang utuh kepada junjungan kami Nabi Muhammad, yang dengan berkahnya terurai segala ikatan, lenyap segala kesedihan, terpenuhi segala kebutuhan, tercapai segala keinginan dan akhir yang baik, serta dicurahkan hujan dari awan berkat wajahnya yang mulia; juga kepada keluarga dan sahabatnya dalam setiap kedipan mata dan hembusan napas sebanyak segala yang Engkau ketahui.",
  },
  {
    id: 4,
    title: "Sholawat Tibbil Qulub (Syifa)",
    virtue: "Sholawat memohon ketenangan hati dan kesembuhan lahir batin.",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ طِبِّ الْقُلُوبِ وَدَوَائِهَا، وَعَافِيَةِ الْأَبْدَانِ وَشِفَائِهَا، وَنُورِ الْأَبْصَارِ وَضِيَائِهَا، وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ",
    latin:
      "Allāhumma ṣalli ‘alā sayyidinā Muḥammadin ṭibbil-qulūbi wa dawā’ihā, wa ‘āfiyatil-abdāni wa syifā’ihā, wa nūril-abṣāri wa ḍiyā’ihā, wa ‘alā ālihī wa ṣaḥbihī wa sallim.",
    translation:
      "Ya Allah, limpahkanlah rahmat dan salam kepada junjungan kami Nabi Muhammad, penyembuh dan obat bagi hati, kesehatan dan kesembuhan bagi badan, serta cahaya dan sinar bagi penglihatan, beserta keluarga dan para sahabatnya.",
  },
  {
    id: 5,
    title: "Sholawat Munjiyat",
    virtue: "Sholawat penyelamat, dibaca ketika memohon perlindungan dan terkabulnya hajat.",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ، وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ",
    latin:
      "Allāhumma ṣalli ‘alā sayyidinā Muḥammadin ṣalātan tunjīnā bihā min jamī‘il-ahwāli wal-āfāt, wa taqḍī lanā bihā jamī‘al-ḥājāt, wa tuṭahhirunā bihā min jamī‘is-sayyi’āt, wa tarfa‘unā bihā ‘indaka a‘lad-darajāt, wa tuballighunā bihā aqṣal-ghāyāti min jamī‘il-khairāti fil-ḥayāti wa ba‘dal-mamāt.",
    translation:
      "Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dengan sholawat yang dengannya Engkau menyelamatkan kami dari segala ketakutan dan bencana, memenuhi segala kebutuhan kami, menyucikan kami dari segala keburukan, mengangkat derajat kami di sisi-Mu ke derajat tertinggi, dan menyampaikan kami kepada puncak segala kebaikan di dunia maupun setelah mati.",
  },
  {
    id: 6,
    title: "Sholawat Badar (Pembuka)",
    virtue: "Sholawat yang populer di Nusantara sebagai doa keselamatan dan keberkahan.",
    arabic:
      "صَلَاةُ اللَّهِ سَلَامُ اللَّهِ عَلَى طٰهٰ رَسُولِ اللَّهِ، صَلَاةُ اللَّهِ سَلَامُ اللَّهِ عَلَى يٰسٓ حَبِيبِ اللَّهِ",
    latin:
      "Ṣalātullāhi salāmullāhi ‘alā Ṭāhā Rasūlillāh, ṣalātullāhi salāmullāhi ‘alā Yāsīn Ḥabībillāh.",
    translation:
      "Rahmat Allah dan keselamatan-Nya semoga tercurah kepada Thaha (Nabi Muhammad) utusan Allah. Rahmat Allah dan keselamatan-Nya semoga tercurah kepada Yasin kekasih Allah.",
  },
  {
    id: 7,
    title: "Sholawat Fatih",
    virtue: "Memohon pembuka pintu kebaikan, petunjuk, dan keteguhan hati.",
    arabic:
      "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ، وَالْخَاتِمِ لِمَا سَبَقَ، نَاصِرِ الْحَقِّ بِالْحَقِّ، وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ، وَعَلَى آلِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ",
    latin:
      "Allāhumma ṣalli wa sallim wa bārik ‘alā sayyidinā Muḥammadinil-fātiḥi limā ughliqa, wal-khātimi limā sabaqa, nāṣiril-ḥaqqi bil-ḥaqqi, wal-hādī ilā ṣirāṭikal-mustaqīm, wa ‘alā ālihī ḥaqqa qadrihī wa miqdārihil-‘aẓīm.",
    translation:
      "Ya Allah, limpahkanlah rahmat, salam, dan keberkahan kepada junjungan kami Nabi Muhammad, pembuka segala yang terkunci, penutup para nabi terdahulu, penolong kebenaran dengan kebenaran, dan penunjuk menuju jalan-Mu yang lurus, serta kepada keluarganya sesuai kedudukan dan derajatnya yang agung.",
  },
  {
    id: 8,
    title: "Sholawat Asyghil",
    virtue: "Memohon keselamatan umat dan perlindungan dari kezaliman.",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَأَشْغِلِ الظَّالِمِينَ بِالظَّالِمِينَ، وَأَخْرِجْنَا مِنْ بَيْنِهِمْ سَالِمِينَ، وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ",
    latin:
      "Allāhumma ṣalli ‘alā sayyidinā Muḥammadin wa asyghiliẓ-ẓālimīna biẓ-ẓālimīn, wa akhrijnā min bainihim sālimīn, wa ‘alā ālihī wa ṣaḥbihī ajma‘īn.",
    translation:
      "Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad, sibukkanlah orang-orang zalim dengan sesama orang zalim, keluarkanlah kami dari tengah-tengah mereka dalam keadaan selamat, beserta seluruh keluarga dan sahabatnya.",
  },
];

export const MAULID_DIBA_ITEMS: DibaSection[] = [
  {
    id: 1,
    title: "Pembuka: Ya Rabbi Shalli ‘Ala Muhammad",
    subtitle: "Bait Pembuka Maulid ad-Diba'i",
    arabic:
      "يَا رَبِّ صَلِّ عَلَى مُحَمَّدْ، يَا رَبِّ صَلِّ عَلَيْهِ وَسَلِّمْ\nيَا رَبِّ بَلِّغْهُ الْوَسِيلَةْ، يَا رَبِّ خُصَّهُ بِالْفَضِيلَةْ\nيَا رَبِّ وَارْضَ عَنِ الصَّحَابَةْ، يَا رَبِّ وَارْضَ عَنِ السُّلَالَةْ",
    latin:
      "Yā rabbi ṣalli ‘alā Muḥammad, yā rabbi ṣalli ‘alaihi wa sallim.\nYā rabbi ballighhul-wasīlah, yā rabbi khuṣṣahū bil-faḍīlah.\nYā rabbi warḍa ‘aniṣ-ṣaḥābah, yā rabbi warḍa ‘anis-sulālah.",
    translation:
      "Ya Tuhanku, limpahkan rahmat kepada Nabi Muhammad; ya Tuhanku, limpahkan rahmat dan salam kepadanya. Ya Tuhanku, sampaikanlah beliau pada kedudukan wasilah; ya Tuhanku, khususkanlah beliau dengan keutamaan. Ya Tuhanku, ridhoilah para sahabatnya; ya Tuhanku, ridhoilah keturunannya.",
  },
  {
    id: 2,
    title: "Rawi 1: Ayat Pembuka (At-Taubah 128 & Al-Ahzab 56)",
    subtitle: "Pembukaan bacaan sebelum kisah Maulid",
    arabic:
      "لَقَدْ جَاءَكُمْ رَسُولٌ مِنْ أَنْفُسِكُمْ عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيصٌ عَلَيْكُمْ بِالْمُؤْمِنِينَ رَءُوفٌ رَحِيمٌ.\nإِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا.",
    latin:
      "Laqad jā’akum rasūlum min anfusikum ‘azīzun ‘alaihi mā ‘anittum ḥarīṣun ‘alaikum bil-mu’minīna ra’ūfur raḥīm.\nInnallāha wa malā’ikatahū yuṣallūna ‘alan-nabiyyi, yā ayyuhalladzīna āmanū ṣallū ‘alaihi wa sallimū taslīmā.",
    translation:
      "Sungguh telah datang kepadamu seorang Rasul dari kaummu sendiri, berat terasa olehnya penderitaanmu, sangat menginginkan (keimanan dan keselamatan) bagimu, amat belas kasihan lagi penyayang terhadap orang-orang mukmin.\nSesungguhnya Allah dan malaikat-malaikat-Nya bersholawat untuk Nabi. Wahai orang-orang yang beriman, bersholawatlah kamu untuk Nabi dan ucapkanlah salam penghormatan kepadanya.",
  },
  {
    id: 3,
    title: "Rawi 2: Alhamdulillahil Qawiyyil Ghalib",
    subtitle: "Pujian kepada Allah dan pengutusan Nabi ﷺ",
    arabic:
      "الْحَمْدُ لِلَّهِ الْقَوِيِّ الْغَالِبِ، الْوَلِيِّ الطَّالِبِ، الْبَاعِثِ الْوَارِثِ الْمَانِحِ السَّالِبِ، عَالِمِ الْكَائِنِ وَالْبَائِنِ وَالزَّائِلِ وَالذَّاهِبِ.",
    latin:
      "Al-ḥamdu lillāhil-qawiyyil-ghālib, al-waliyyiṭ-ṭālib, al-bā‘itsil-wāritsil-māniḥis-sālib, ‘ālimil-kā’ini wal-bā’ini waz-zā’ili wadz-dzāhib.",
    translation:
      "Segala puji bagi Allah Yang Maha Kuat lagi Maha Mengalahkan, Maha Pelindung lagi Maha Menuntut, Yang Membangkitkan, Yang Mewarisi, Yang Memberi dan Mencabut, Yang Mengetahui segala yang ada, yang tampak, yang lenyap, dan yang pergi.",
  },
  {
    id: 4,
    title: "Rawi 3: Kemuliaan Nasab dan Cahaya Kenabian",
    subtitle: "Keutamaan Rasulullah ﷺ sebagai rahmat bagi semesta alam",
    arabic:
      "قِيلَ هُوَ آدَمُ قَالَ آدَمُ بِهِ أُنِيلُهُ أَعْلَى الْمَرَاتِبِ. صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.\nأَرْسَلَهُ اللَّهُ رَحْمَةً لِلْعَالَمِينَ، وَإِمَامًا لِلْمُتَّقِينَ، وَحُجَّةً عَلَى الْخَلَائِقِ أَجْمَعِينَ.",
    latin:
      "Qīla huwa Ādamu qāla Ādamu bihī unīluhu a‘lal-marātib. Ṣallallāhu ‘alaihi wa sallama wa ‘alā ālihī wa ṣaḥbihī ajma‘īn.\nArsalahullāhu raḥmatan lil-‘ālamīn, wa imāman lil-muttaqīn, wa ḥujjatan ‘alal-khalā’iqi ajma‘īn.",
    translation:
      "Dikatakan: apakah dia Adam? Allah berfirman: dengan sebabnya Aku berikan kepada Adam derajat tertinggi. Semoga sholawat dan salam tercurah kepada beliau, keluarga, dan para sahabatnya. Allah mengutus beliau sebagai rahmat bagi seluruh alam, pemimpin orang-orang bertakwa, dan hujjah bagi seluruh makhluk.",
  },
  {
    id: 5,
    title: "Mahallul Qiyam: Ya Nabi Salam ‘Alaika",
    subtitle: "Bacaan saat berdiri menghormati kelahiran Rasulullah ﷺ",
    arabic:
      "يَا نَبِي سَلَامٌ عَلَيْكَ، يَا رَسُولُ سَلَامٌ عَلَيْكَ\nيَا حَبِيبُ سَلَامٌ عَلَيْكَ، صَلَوَاتُ اللَّهِ عَلَيْكَ\nأَشْرَقَ الْبَدْرُ عَلَيْنَا، فَاخْتَفَتْ مِنْهُ الْبُدُورُ\nمِثْلَ حُسْنِكَ مَا رَأَيْنَا، قَطُّ يَا وَجْهَ السُّرُورِ\nمَرْحَبًا يَا مَرْحَبًا، مَرْحَبًا جَدَّ الْحُسَيْنِ",
    latin:
      "Yā Nabī salāmun ‘alaik, yā Rasūl salāmun ‘alaik.\nYā Ḥabīb salāmun ‘alaik, ṣalawātullāhi ‘alaik.\nAsyraqal-badru ‘alainā, fakhtafat minhul-budūr.\nMitsla ḥusnika mā ra’ainā, qaṭṭu yā wajhas-surūr.\nMarḥaban yā marḥaban, marḥaban jaddal-Ḥusain.",
    translation:
      "Wahai Nabi, salam sejahtera bagimu; wahai Rasul, salam sejahtera bagimu. Wahai Kekasih, salam sejahtera bagimu; semoga sholawat Allah selalu tercurah kepadamu. Telah terbit bulan purnama di atas kami, hingga pudarlah cahaya purnama lainnya. Tak pernah kami melihat keindahan sepertimu sama sekali, wahai wajah yang penuh kegembiraan. Selamat datang wahai kakeknya Al-Husain.",
  },
  {
    id: 6,
    title: "Doa Penutup Maulid Diba'",
    subtitle: "Doa keberkahan, ampunan, dan syafaat Rasulullah ﷺ",
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.\nاللَّهُمَّ انْفَعْنَا بِمَحَبَّتِهِ، وَاحْشُرْنَا فِي زُمْرَتِهِ، وَارْزُقْنَا شَفَاعَتَهُ، وَاغْفِرْ لَنَا وَلِوَالِدِينَا وَلِجَمِيعِ الْمُسْلِمِينَ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ. آمِينَ.",
    latin:
      "Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn, Allāhumma ṣalli wa sallim ‘alā sayyidinā Muḥammadin wa ‘alā ālihī wa ṣaḥbihī ajma‘īn.\nAllāhummanfa‘nā bimaḥabbatih, waḥsyurnā fī zumratih, warzuqnā syafā‘atah, waghfir lanā wa liwālidīnā wa lijamī‘il-muslimīn, biraḥmatika yā arḥamar-rāḥimīn. Āmīn.",
    translation:
      "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam. Ya Allah, limpahkan sholawat dan salam kepada junjungan kami Nabi Muhammad, keluarga, dan seluruh sahabatnya. Ya Allah, berilah kami manfaat dengan mencintainya, kumpulkanlah kami dalam golongannya, anugerahkanlah kami syafaatnya, serta ampunilah kami, kedua orang tua kami, dan seluruh kaum muslimin dengan rahmat-Mu wahai Yang Maha Penyayang di antara para penyayang. Amin.",
  },
];

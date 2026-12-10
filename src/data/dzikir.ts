export type DzikirTime = "pagi" | "petang" | "keduanya";

export interface DzikirItem {
  id: number;
  title: string;
  time: DzikirTime;
  targetCount: number;
  repeatLabel: string;
  arabic: string;
  latin: string;
  translation: string;
  note: string;
}

export const DZIKIR_ITEMS: DzikirItem[] = [
  {
    id: 1,
    title: "Ayat Kursi (Al-Baqarah: 255)",
    time: "keduanya",
    targetCount: 1,
    repeatLabel: "1x",
    arabic:
      "اَللّٰهُ لَا اِلٰهَ اِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ ۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌ ۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِ ۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗ اِلَّا بِاِذْنِهٖ ۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْ ۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖ اِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَ ۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ",
    latin:
      "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta'khużuhū sinatuw wa lā naum, lahū mā fis-samāwāti wa mā fil-arḍ, man żallażī yasyfa'u 'indahū illā bi'iżnih, ya'lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai'im min 'ilmihī illā bimā syā', wasi'a kursiyyuhus-samāwāti wal-arḍ, wa lā ya'ūduhū ḥifẓuhumā, wa huwal-'aliyyul-'aẓīm.",
    translation:
      "Allah, tidak ada tuhan selain Dia. Yang Mahahidup, Yang terus-menerus mengurus makhluk-Nya, tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya, dan Dia Mahatinggi, Mahabesar.",
    note: "Barang siapa membacanya di pagi hari akan dilindungi dari gangguan jin hingga petang, dan di petang hari hingga pagi (HR. Al-Hakim).",
  },
  {
    id: 2,
    title: "Surat Al-Ikhlas, Al-Falaq, dan An-Nas",
    time: "keduanya",
    targetCount: 3,
    repeatLabel: "3x",
    arabic:
      "قُلْ هُوَ اللّٰهُ اَحَدٌ ۝ اَللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۝ وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ ࣖ",
    latin:
      "Qul huwallāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakul lahū kufuwan aḥad. (Dilanjutkan Al-Falaq dan An-Nas masing-masing 3x).",
    translation:
      "Katakanlah: Dialah Allah Yang Maha Esa. Allah tempat meminta segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan, dan tidak ada sesuatu yang setara dengan Dia.",
    note: "Membaca Al-Ikhlas, Al-Falaq, dan An-Nas masing-masing 3x di pagi dan petang cukup menjadi pelindung dari segala sesuatu (HR. Abu Dawud & Tirmidzi).",
  },
  {
    id: 3,
    title: "Dzikir Memasuki Pagi Hari",
    time: "pagi",
    targetCount: 1,
    repeatLabel: "1x",
    arabic:
      "اَصْبَحْنَا وَاَصْبَحَ الْمُلْكُ لِلّٰهِ، وَالْحَمْدُ لِلّٰهِ، لَا اِلٰهَ اِلَّا اللّٰهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ",
    latin:
      "Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli syai'in qadīr.",
    translation:
      "Kami telah memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada tuhan selain Allah Yang Maha Esa, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan bagi-Nya pujian, dan Dia Mahakuasa atas segala sesuatu.",
    note: "Dibaca saat pagi hari (HR. Muslim).",
  },
  {
    id: 4,
    title: "Dzikir Memasuki Petang Hari",
    time: "petang",
    targetCount: 1,
    repeatLabel: "1x",
    arabic:
      "اَمْسَيْنَا وَاَمْسَى الْمُلْكُ لِلّٰهِ، وَالْحَمْدُ لِلّٰهِ، لَا اِلٰهَ اِلَّا اللّٰهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ",
    latin:
      "Amsainā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli syai'in qadīr.",
    translation:
      "Kami telah memasuki waktu petang dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada tuhan selain Allah Yang Maha Esa, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan bagi-Nya pujian, dan Dia Mahakuasa atas segala sesuatu.",
    note: "Dibaca saat petang hari (HR. Muslim).",
  },
  {
    id: 5,
    title: "Sayyidul Istighfar",
    time: "keduanya",
    targetCount: 1,
    repeatLabel: "1x",
    arabic:
      "اَللّٰهُمَّ اَنْتَ رَبِّيْ لَا اِلٰهَ اِلَّا اَنْتَ، خَلَقْتَنِيْ وَاَنَا عَبْدُكَ، وَاَنَا عَلٰى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، اَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، اَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَاَبُوْءُ بِذَنْبِيْ فَاغْفِرْ لِيْ فَاِنَّهٗ لَا يَغْفِرُ الذُّنُوْبَ اِلَّا اَنْتَ",
    latin:
      "Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa anā 'abduka, wa anā 'alā 'ahdika wa wa'dika mastaṭa'tu, a'ūżu bika min syarri mā ṣana'tu, abū'u laka bini'matika 'alayya wa abū'u biżanbī fagfir lī fa innahū lā yagfiruż-żunūba illā anta.",
    translation:
      "Ya Allah, Engkau adalah Rabbku, tidak ada tuhan selain Engkau. Engkau yang menciptakanku dan aku adalah hamba-Mu. Aku berada di atas perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari keburukan yang kuperbuat. Aku mengakui nikmat-Mu kepadaku dan mengakui dosaku, maka ampunilah aku, karena sesungguhnya tidak ada yang mengampuni dosa selain Engkau.",
    note: "Penghulu istighfar; barang siapa membacanya dengan yakin di pagi atau petang lalu wafat sebelum waktu berikutnya, ia termasuk penghuni surga (HR. Bukhari).",
  },
  {
    id: 6,
    title: "Doa Perlindungan Pagi & Petang",
    time: "keduanya",
    targetCount: 3,
    repeatLabel: "3x",
    arabic:
      "بِسْمِ اللّٰهِ الَّذِيْ لَا يَضُرُّ مَعَ اسْمِهٖ شَيْءٌ فِى الْاَرْضِ وَلَا فِى السَّمَاءِ وَهُوَ السَّمِيْعُ الْعَلِيْمُ",
    latin:
      "Bismillāhillażī lā yaḍurru ma'asmihī syai'un fil-arḍi wa lā fis-samā'i wa huwas-samī'ul-'alīm.",
    translation:
      "Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun di bumi maupun di langit yang dapat membahayakan, dan Dia Maha Mendengar lagi Maha Mengetahui.",
    note: "Dibaca 3x di pagi dan petang, tidak akan ada bahaya yang menimpa secara tiba-tiba (HR. Abu Dawud & Tirmidzi).",
  },
  {
    id: 7,
    title: "Ridha kepada Allah, Islam, dan Nabi Muhammad SAW",
    time: "keduanya",
    targetCount: 3,
    repeatLabel: "3x",
    arabic:
      "رَضِيْتُ بِاللّٰهِ رَبًّا، وَبِالْاِسْلَامِ دِيْنًا، وَبِمُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    latin:
      "Raḍītu billāhi rabbā, wa bil-islāmi dīnā, wa bi-Muḥammadin ṣallallāhu 'alaihi wa sallama nabiyyā.",
    translation:
      "Aku ridha Allah sebagai Rabbku, Islam sebagai agamaku, dan Nabi Muhammad SAW sebagai nabiku.",
    note: "Dibaca 3x di pagi dan petang hari (HR. Abu Dawud & Ahmad).",
  },
  {
    id: 8,
    title: "Mohon Ilmu Bermanfaat, Rezeki Halal, dan Amal Diterima",
    time: "pagi",
    targetCount: 1,
    repeatLabel: "1x",
    arabic:
      "اَللّٰهُمَّ اِنِّيْ اَسْاَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    latin:
      "Allāhumma innī as'aluka 'ilman nāfi'ā, wa rizqan ṭayyibā, wa 'amalan mutaqabbalā.",
    translation:
      "Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik/halal, dan amal yang diterima.",
    note: "Dibaca pada pagi hari setelah Subuh (HR. Ibnu Majah).",
  },
  {
    id: 9,
    title: "Perlindungan dari Keburukan Makhluk di Petang Hari",
    time: "petang",
    targetCount: 3,
    repeatLabel: "3x",
    arabic: "اَعُوْذُ بِكَلِمَاتِ اللّٰهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    latin: "A'ūżu bikalimātillāhit-tāmmāti min syarri mā khalaq.",
    translation:
      "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang Dia ciptakan.",
    note: "Dibaca 3x saat petang hari untuk perlindungan dari sengatan/gangguan makhluk (HR. Muslim).",
  },
  {
    id: 10,
    title: "Tasbih & Tahmid",
    time: "keduanya",
    targetCount: 100,
    repeatLabel: "100x",
    arabic: "سُبْحَانَ اللّٰهِ وَبِحَمْدِهٖ",
    latin: "Subḥānallāhi wa biḥamdih.",
    translation: "Mahasuci Allah dan segala puji bagi-Nya.",
    note: "Barang siapa membacanya 100x di pagi dan petang, tidak ada yang datang pada hari kiamat dengan amalan lebih utama kecuali yang membaca sama atau lebih banyak (HR. Muslim).",
  },
];

/**
 * Section II (7-band) of "4_7_band_asoslantirish.docx", transliterated from
 * Cyrillic to Latin script. Nothing is added or reworded. Left out on
 * request: the document title, intro and subtitle, section I (4-band) and
 * section III (the oral briefing text); also the one line about the Word
 * conversion of the calculator.
 */

export type QA = { q: string; a: string }

/* ───────────── II. Oʻzbekistonning ilmiy-texnologik rivojlanish xaritasi (7-band) ───────────── */

export const BAND7 = {
  title: 'Oʻzbekistonning ilmiy-texnologik rivojlanish xaritasi (7-band)',
  numbersTitle: '1. Raqamlar bilan asoslash',
  numbersHead: ['Koʻrsatkich', 'Miqdor'],
  numbers: [
    { label: 'Sanoat korxonalari, 2025-yil 1-iyul', value: '59 010 ta' },
    { label: '2021–2026-yillardagi ilmiy loyiha yozuvlari', value: '1 758 ta' },
    { label: 'Doktorantura va izlanuvchilik bazasidagi noyob shaxslar', value: '55 283 nafar' },
    { label: 'Ilmiy va taʼlim tashkilotlari', value: '260 ta' },
  ],
  fieldsHead: ['Fan yoʻnalishi', 'Oʻqishga qabul qilingan maqomidagilar'],
  fields: [
    { name: 'Pedagogika', value: 8821 },
    { name: 'Iqtisodiyot', value: 6077 },
    { name: 'Texnika', value: 3517 },
    { name: 'Kimyo', value: 1823 },
    { name: 'Qishloq xoʻjaligi', value: 1564 },
    { name: 'Biologiya', value: 1325 },
    { name: 'Fizika-matematika', value: 903 },
    { name: 'Geologiya', value: 446 },
    { name: 'Farmatsevtika', value: 92 },
  ],
  fieldsNote:
    'Izoh: raqamlar avvalgi dastlabki tahlildan olingan; barcha faol tadqiqotchilar sonini ifodalamaydi. Korxonalarning kadrlarga aniq talabi hali shakllantirilmagan.',
  regionsTitle: '2. Hududlar kesimida tahlil',
  regionsHead: ['Hudud', 'Sanoat, trln soʻm (2025)', 'Loyiha', 'Potensial aloqador', 'Ulushi'],
  regions: [
    { name: 'Navoiy', volume: '195,2', projects: 17, linked: 14, share: 82 },
    { name: 'Andijon', volume: '107,9', projects: 22, linked: 7, share: 32 },
    { name: 'Fargʻona', volume: '59,4', projects: 17, linked: 10, share: 59 },
    { name: 'Samarqand', volume: '57,8', projects: 49, linked: 13, share: 27 },
    { name: 'Buxoro', volume: '53,5', projects: 20, linked: 5, share: 25 },
    { name: 'Qashqadaryo', volume: '47,8', projects: 30, linked: 13, share: 43 },
    { name: 'Namangan', volume: '40,1', projects: 49, linked: 34, share: 69 },
    { name: 'Jizzax', volume: '35,3', projects: 13, linked: 5, share: 38 },
    { name: 'Xorazm', volume: '34,3', projects: 19, linked: 9, share: 47 },
    { name: 'Qoraqalpogʻiston R.', volume: '29,1', projects: 60, linked: 9, share: 15 },
    { name: 'Sirdaryo', volume: '26,3', projects: 8, linked: 3, share: 38 },
    { name: 'Surxondaryo', volume: '18,8', projects: 18, linked: 9, share: 50 },
  ],
  regionsNote:
    'Sanoatga potensial aloqadorlik korxona bilan shartnoma mavjudligini yoki aniq texnologik muvofiqlikni anglatmaydi. Jadval avvalgi saralashdagi 12 hududni qamrab oladi; Toshkent shahri va viloyati uchun ushbu kesimda yakuniy hisob keltirilmagan.',
  mapQaTitle: '4. Xarita boʻyicha savol-javoblar',
  mapQa: [
    { q: 'Oddiy xaritadan farqi?', a: 'Sanoat ehtiyoji, ilmiy salohiyat, moliyalashtirish, sinov va tijoratlashtirishni bogʻlaydigan boshqaruv tizimi.' },
    { q: 'Qanday maʼlumotlar kiritiladi?', a: 'Texnologik ehtiyojlar, loyihalar, tadqiqotchilar, laboratoriyalar, patentlar, startaplar va sinovlar.' },
    { q: 'Manbalar?', a: 'Stat.uz, loyiha.ilmiy.uz, doktorantura tizimi, vazirliklar, korxonalar va ilmiy tashkilotlar.' },
    { q: 'Kim yangilaydi?', a: 'Korxonalar ehtiyojlarni, ilmiy tashkilotlar natijalarni kiritadi; Agentlik muvofiqlashtiradi.' },
    { q: 'Qoʻshimcha mablagʻ kerakmi?', a: 'Mavjud tizimlarda prototip; toʻliq integratsiya xarajatlari texnik topshiriq asosida hisoblanadi.' },
    { q: 'Doktorantura kvotalariga taʼsiri?', a: 'Tasdiqlangan texnologik va kadr ehtiyojlari asosida kvotalar boʻyicha takliflar.' },
    { q: 'Hududda olim boʻlmasa?', a: 'Boshqa hududdagi ilmiy jamoa bilan kooperatsiya.' },
    { q: 'Startaplar qanday integratsiya qilinadi?', a: 'Korxona muammosi buyurtmaga aylantiriladi, yechim sinovdan oʻtkaziladi, birinchi xaridor topiladi.' },
    { q: 'Amaliy natija?', a: 'Davlat mablagʻlarini ustuvor vazifalarga yoʻnaltirish, joriy etishni tezlashtirish va takroriy tadqiqot xavfini kamaytirish.' },
  ] satisfies QA[],
  pilotTitle: '5. Pilot tarmoqlar',
  pilotHead: ['Tarmoq', 'Hududlar', 'Potensial hamkorlar', 'Yoʻnalish'],
  pilot: [
    {
      sector: 'Togʻ-kon va metallurgiya',
      regions: 'Navoiy, Toshkent vil.',
      partners: 'NKMK, OKMK, Navoiyuran',
      focus: 'Nodir metallar, boyitish, chiqindilar',
    },
    {
      sector: 'Avtomobilsozlik va elektrotexnika',
      regions: 'Andijon, Jizzax, Samarqand',
      partners: 'UzAuto Motors, BYD Uzbekistan Factory, SamAuto',
      focus: 'Komponentlar, mexatronika, robototexnika',
    },
    {
      sector: 'Kimyo va neft-gaz',
      regions: 'Qashqadaryo, Buxoro, Fargʻona, Navoiy',
      partners: 'Uzbekistan GTL, Navoiyazot, Fargʻonaazot',
      focus: 'Katalizatorlar, polimerlar, energiya samaradorligi',
    },
  ],
  pilotNote: 'Pilot tarmoqlar va hamkorlar — tavsiya, kelishilgan yakuniy roʻyxat emas.',
  kpiTitle: '6. 2027-yil uchun taklif etilayotgan KPI',
  kpiHead: ['Koʻrsatkich', 'Maqsad'],
  kpi: [
    { label: 'Qamrab olingan hududlar', value: 14 },
    { label: 'Pilot tarmoqlar', value: 3 },
    { label: 'Yirik sanoat korxonalari', value: 30 },
    { label: 'Texnologik vazifalar', value: 100 },
    { label: 'Ilmiy ijrochisi aniqlangan vazifalar', value: 60 },
    { label: 'Sanoat sinovi boshlangan ishlanmalar', value: 30 },
    { label: 'Joriy etilgan texnologiyalar', value: 15 },
    { label: 'Litsenziya va tijorat shartnomalari', value: 10 },
    { label: 'Birinchi pullik buyurtma olgan startaplar', value: 10 },
  ],
  kpiNote:
    'Maqsadlar tasdiqlangan reja emas. Prezidentga 100 → 60 → 30 → 15 → 10 bosqichlaridagi natijalar koʻrsatiladi. Har bir bogʻlanish texnik topshiriq, moliyalashtirish shartnomasi, sinov bayonnomasi, qabul qilish dalolatnomasi yoki tijorat shartnomasi bilan tasdiqlanishi shart.',
} as const

/* ───────────── 3. Ilovadagi aniq savollarga javoblar ───────────── */

export type CaseStudy = {
  id: string
  title: string
  text: string[]
  qa: QA[]
  proposal?: string
  scenario?: { title: string; head: [string, string]; rows: { label: string; value: string }[]; note: string }
}

export const CASES_TITLE = '3. Ilovadagi aniq savollarga javoblar'

export const CASES: CaseStudy[] = [
  {
    id: 'wool',
    title: '3.1. Surxondaryo — mahalliy jun tolasini qayta ishlash',
    text: [
      '2026-yil 8-mayda eʼlon qilingan Co-funding-2026 tanlovining 2.1-bandida jun tolasini qayta ishlab yangi mahsulot olish texnologiyasi nazarda tutilgan. Tanlov PF–21-son Farmon ijrosi doirasida eʼlon qilingan; arizalar 8-iyungacha qabul qilingan, tadqiqot muddati 3 yilgacha. Manba: https://gov.uz/oz/innovation/contest/view/163982',
    ],
    qa: [
      {
        q: 'Qaysi ilmiy jamoa bilan shartnoma tuzilgan?',
        a: 'Ochiq manbada tasdiqlangan gʻolib va shartnoma aniqlanmagan. loyiha.ilmiy.uz orqali tekshirish zarur.',
      },
      { q: 'Qaysi korxona sinov oʻtkazadi?', a: 'Tanlov eʼlonida aniq korxona nomi keltirilmagan.' },
      {
        q: 'Qanday mahsulot olish mumkin?',
        a: 'Issiqlik saqlovchi qurilish materiallari, texnik namat, tovush izolyatsiyasi materiallari — ehtimoliy yechimlar.',
      },
      {
        q: 'Ahamiyati va natijasi?',
        a: 'Mahalliy xomashyoni chuqur qayta ishlash, qoʻshimcha qiymat; qayta ishlangan jun hajmi, tannarx, sinov va xarid shartnomalari bilan baholanadi.',
      },
    ],
    proposal: '«Sanoat ehtiyojidan ilmiy buyurtmagacha» yoʻnalishida pilot loyiha sifatida kiritish.',
  },
  {
    id: 'railway',
    title: '3.2. Samarqand — Xitoy–Qirgʻiziston–Oʻzbekiston temir yoʻli',
    text: [
      'Ilovada Samarqand davlat universitetining temir yoʻl zamini deformatsiyasini oʻrganish boʻyicha amaliy loyihasi davlat ilmiy dasturiga kiritilgani qayd etilgan.',
    ],
    qa: [
      { q: 'Amaliy ahamiyati?', a: 'Deformatsiyani prognozlash, muhandislik xavflari va ekspluatatsiya xarajatlarini kamaytirish.' },
      { q: 'Qaysi uchastkada sinov oʻtkaziladi?', a: 'Aniq uchastka tasdiqlanmagan.' },
      { q: 'Natijani qabul qiluvchi tashkilot belgilanganmi?', a: 'Tasdiqlovchi hujjat aniqlanmagan.' },
      {
        q: 'Kimlarni jalb qilish mumkin?',
        a: '«Oʻzbekiston temir yoʻllari» AJ, loyihalash institutlari va qurilish uchun masʼul tashkilotlar.',
      },
      { q: 'Kutilayotgan natija?', a: 'Prognozlash metodikasi, muhandislik tavsiyalari va monitoring texnologiyasi.' },
    ],
    proposal:
      'universitetdan texnik topshiriq, shartnoma va kalendar rejasini olib, sinov uchastkasi va natijani qabul qiluvchi tashkilotni belgilash.',
  },
  {
    id: 'microcalcite',
    title: '3.3. Navoiy, Karmana — mikrokalsit ishlab chiqarish',
    text: [
      'Ilovada Fanlar akademiyasining Navoiy boʻlimi va «Nomaʼdan minerallari» MChJ hamkorligida grant asosida mikrokalsit sexi ochilgani keltirilgan. Avvalgi tahlilda umumiy qiymat 3,2 mlrd soʻm, yillik loyiha quvvati 6 000 tonna deb koʻrsatilgan. Mikrokalsit lak-boʻyoq, polimer, plastmassa, rezina va qurilish materiallarida qoʻllanilishi mumkin.',
    ],
    qa: [
      { q: 'Amalda qancha ishlab chiqarildi?', a: 'Faqat loyiha quvvati maʼlum, amaldagi hajm tasdiqlanmagan.' },
      { q: 'Qancha sotildi?', a: 'Korxonaning realizatsiya hisoboti zarur.' },
      { q: 'Qaysi korxonalar takroriy buyurtma berdi?', a: 'Xarid shartnomalari va elektron hisobvaraq-fakturalar orqali aniqlanadi.' },
      { q: 'Ilmiy tashkilot qancha daromad oldi?', a: 'Litsenziya, xoʻjalik shartnomasi va moliyaviy hisobotlar orqali aniqlanadi.' },
      {
        q: 'Misolning ahamiyati?',
        a: 'Ilmiy ishlanmaning ishlab chiqarish quvvatiga aylantirilgani; iqtisodiy samara alohida tasdiqlanishi kerak.',
      },
    ],
    scenario: {
      title: 'Shartli iqtisodiy ssenariy',
      head: ['Koʻrsatkich', 'Shartli qiymat'],
      rows: [
        { label: 'Quvvatdan foydalanish', value: '75%' },
        { label: 'Yillik mahsulot', value: '4 500 tonna' },
        { label: 'Sotuv narxi / tannarx', value: '1 000 000 / 650 000 soʻm/tonna' },
        { label: 'Yillik tushum', value: '4,5 mlrd soʻm' },
        { label: 'Tannarx chegirilgan natija', value: '1,575 mlrd soʻm' },
        { label: '3% shartli litsenziya ajratmasi', value: '135 mln soʻm' },
      ],
      note: 'Bu haqiqiy moliyaviy natija emas. Soliq va boshqa xarajatlar hisoblanmagan.',
    },
  },
]

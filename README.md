# Region Statistics

O'zbekiston 14 hududi kesimida: sanoat korxonalari, ularga mos ilmiy loyihalar va
ularning amalga oshirilganlik darajasi, ilmiy kadrlar va ilmiy mavzular.

Stack: React 19 + Vite + TypeScript + Tailwind v4 + i18next + TanStack Query.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npm run lint
```

## Ma'lumotlar

- `public/data/regions.json` — `texnologik_karta_geo_v6.html` ichidagi ma'lumotdan yasaladi
  (2024-yil innovatsion ko'rsatkichlari bilan):
  `node scripts/extract-data.mjs ~/Desktop/texnologik_karta_geo_v6.html`
- `public/data/science-map.json` va `public/data/topics/<hudud>.json` — «Ilmiy-texnologik xarita»
  (Innovatsion rivojlanish agentligi, 2026): Excel va ikkita Word hujjatidan yasaladi
  (kirill → lotin, F.I.Sh. kiritilmaydi; `pip install openpyxl` kerak):
  `python3 scripts/extract_science_map.py ilmiy_mavzular_tarmoq_hudud.xlsx Ilmiy_texnologik_xarita.docx Ilmiy_texnologik_xarita_rahbariyat_uchun.docx`
- `src/features/national/data/word.ts` — `4_7_band_asoslantirish.docx` ning toʻliq matni
  (kirilldan lotinga oʻgirilgan, hech narsa qoʻshilmagan).
- Xarita konturlari — `anjumanlar.uz` loyihasidagi `uzRegionMap.ts` (Figma 73:1342).

Backend endpoint paydo bo'lsa, faqat `src/features/regions/api/regionsApi.ts` o'zgaradi.

## Struktura (feature-first, imb.uz kabi)

```
src/
├── app/            main, App, i18n (uz.json)
├── features/
│   ├── regions/    api · hooks · types · constants · helpers · components · pages/sections · data
│   └── national/   Word hujjati bo'limlari: data · components · pages
├── shared/         ui · helpers · hooks
└── styles/         Tailwind + dizayn tokenlari (faqat yorug')
```

Sahifa ochilganda Toshkent shahri tanlangan bo'ladi. Tanlangan hudud, ko'rsatkich va bo'lim URL'da saqlanadi
(`?hudud=navoi&korsatkich=industryShare&bolim=tashkilotlar`) — havolani ulashish mumkin.

# CARE · Seminar Proposal (web)

Deck seminar proposal tesis CARE sebagai situs interaktif (Vite + React + TypeScript).

## Menjalankan
```
npm install
npm run dev        # http://localhost:5173
npm run build      # keluaran di dist/
npm run preview
```

## Kontrol
`←` `→` / spasi: pindah slide · `N`: catatan pembicara · `G`: daftar slide · `F`: layar penuh · tautan `#/12` membuka slide 12.

## Struktur
- `src/deck.tsx`: urutan slide. Slide statis diambil dari `src/generated/slides.json`; slide interaktif ada di `src/slides/`.
- `tools/export_slides.py`: membuat ulang `slides.json` dan `slide.css` dari `../deck-html/build.py` (`python -I tools/export_slides.py`). Jalankan lagi bila slide statis di `build.py` berubah.
- `public/assets/`: ikon 3D (Fluent, lisensi di `icons/LICENSE`), poster, dan `video.mp4` (versi kompres 1280p dari `Video_CARE_Sinematik_v3.mp4`).

## Deploy ke Vercel
Impor folder ini sebagai proyek (preset Vite terdeteksi), atau `npx vercel` lalu `npx vercel --prod`. Tautan bersifat publik bagi yang mengetahuinya.

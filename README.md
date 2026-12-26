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
- `src/deck.tsx`: urutan slide dan catatan pembicara (24 slide utama, 4 slide cadangan).
- `src/materi/latar.tsx`, `metode.tsx`, `evaluasi.tsx`: isi slide.
- `src/materi/kit.tsx`: komponen bersama (kerangka slide, tabel, pecahan, tombol pilihan, panah).
- `src/slide.css`: gaya slide. Biru hanya untuk Luna, ungu hanya untuk Terra, hijau zaitun hanya untuk Sol, cokelat-oranye hanya untuk Astra.
- `src/Player.tsx`, `src/app.css`: navigasi dan bingkai.

Slide interaktif: 3 (jumlah tugas), 15 (aturan pemilihan), 18 (macro-F1).

## Deploy ke Vercel
Impor folder ini sebagai proyek (preset Vite terdeteksi), atau `npx vercel` lalu `npx vercel --prod`. Tautan bersifat publik bagi yang mengetahuinya.

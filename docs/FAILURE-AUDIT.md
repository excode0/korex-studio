# Failure Audit — Before/After korex (brief §4 & §16)

Proyek ini **bukan repositori git** (`git status` → fatal), jadi langkah §4.1 (inspeksi git diff)
tidak bisa dijalankan. Bukti pengganti: timestamp berkas, hash MD5, dan pelacakan impor aktual.

## Ronde 1 (laporan lama) — mengapa frame hampir identik

Sumber: `docs/before-after-1.jpg`, `docs/before-after-2.jpg`, `out/before/*` (14:31) vs `out/after/*` (14:37).
Bukti kuat: **MD5 `out/before/perintah.png` = MD5 `out/after/perintah.png`** (`d269f024…`) — berkas "after"
itu identik byte-per-byte dengan berkas "before", jadi sama sekali tidak dirender ulang atau tidak berubah.

| Scene | Komponen lama | Komponen baru (ronde 1) | Perbedaan visual aktual | Akar penyebab |
|---|---|---|---|---|
| 375 · Magelang | `Magelang` bespoke, zoom global | Sama + figur/mobil baru | Kecil: mobil sedikit lebih rapi; zoom hilang tak terlihat di still | Komposisi & palet identik; perubahan di bawah ambang keterbacaan |
| 705 · Perintah | `Perintah` bespoke | Sama + pistol kecil | **Nol** (MD5 identik) | Output after basi/tidak dirender ulang; komponen baru tak terlihat |
| 1045 · Skenario | `Skenario` bespoke | + pistol, figur baru | Kecil | Adegan, palet, font sama |
| 2860 · CCTV | `CctvHilang` bespoke | Hampir tak berubah | Nyaris nol | Adegan tidak disentuh selain timing |
| 3870 · Sidang | `Sidang` bespoke | Gelembung & palu diperbaiki | Kecil di thumbnail | Idem |
| 4330 · Vonis awal | `VonisAwal` bespoke | Layout papan digeser | Kecil | Idem |
| 365 · Jessica | `NoirArt evidence` generik | Timing berbobot | Nyaris nol di still | Template generik + palet + font identik |

### Akar penyebab ronde 1 (terkonfirmasi saat audit v2)

1. **Perubahan salah alamat**: ronde 1 memperbaiki sistem tak terlihat (timing, QC), bukan pengalaman visual.
2. **Token tanpa gigi**: `tokens.ts` sudah berisi palet korex, tetapi `sambo-scenes.tsx` masih memakai
   **65 literal hex** dan **0 rujukan token**; `NoirArt.tsx` 38 hex; `scenes.tsx` 21 hex. Palet produksi
   tidak pernah sampai ke frame.
3. **Direktur tidak menggerakkan tata letak**: `director.ts` dibaca `scenes.tsx`, tetapi hanya dipakai untuk
   memilih varian blok headline; gambar tetap full-bleed dengan satu kerangka (judul atas → gambar → caption).
4. **Placeholder salah skala**: cue tanpa foto dirender full-screen sebagai inisial raksasa (mis. "RE"),
   menutupi seluruh ilustrasi adegan — terlihat di frame 705 sebelum perbaikan v2.
5. **Font**: `@remotion/google-fonts` sudah terpasang dan aktif di ronde 1 (Manrope terlihat di baseline
   v2-before); ini bukan lagi akar masalah.
6. **Tidak ada perbandingan frame yang terkontrol**: frame after tidak selalu dirender ulang dari sumber terbaru.

## Ronde 2 (v2) — audit yang dijalankan sebelum perubahan

1. Komposisi aktif: satu-satunya ID `KorexVertical` (`src/remotion/Root.tsx`), 1080×1920@30, durasi dari
   `calculateMetadata` → `totalFrames`. Tidak ada ID lain; tidak ada komposisi lama yang tersisa.
2. Impor adegan: `scenes.tsx` → `SAMBO_SCENES` (Sambo, 15 bab) atau `NoirArt` (49 kasus lain). Keduanya aktif.
3. Registry konten: 50 JSON via `ALL_CASES`; bab dirakit `buildChapters`; manifest per bab di `docs/manifests/`.
4. Token: lihat poin 2 di atas (hex keras ditemukan dan dipetakan).
5. Aset: 212/340 aset berfoto (verified), 128 placeholder eksplisit; manifest mencatat status.
6. Skrip render: `npx remotion still src/remotion/index.ts KorexVertical <out> --frame=N --props=out/props-*.json`.
7. Output: baseline ronde ini dirender ke `out/v2-before/` pada **7 frame yang sama** (375, 705, 1045, 2860,
   3870, 4330, 365) dengan slug & pengaturan identik, lalu dibandingkan dengan `out/v2-after/`.

## Perbandingan per scene (ronde 2, frame identik)

| Scene | Komponen lama | Komponen baru | Perbedaan visual aktual | Akar penyebab yang diperbaiki |
|---|---|---|---|---|
| 375 · Magelang | `cinematic-wide`: art full-bleed, area atas kosong, art tertutup alas gelap | Stage berbingkai + crop area aksi + label media | **Besar**: seni terbingkai 1000×900 di y 566–1466, headline bersih di atas, gunung/mobil/garis rute terlihat utuh, caption di piring solid | Engine komposisi (`lib/layout.ts`) + token |
| 705 · Perintah | Placeholder "RE" full-screen menutupi adegan | Stage + kartu placeholder ringkas di atas caption | **Besar**: adegan Perintah (figur, pistol, gelembung, stamp) terlihat; "RE" jadi kartu identitas kecil berlabel ILUSTRASI | Placeholder tidak lagi full-screen |
| 1045 · Skenario | Art kecil di bawah, caption menimpa figur | Stage + crop y 700–1800 + chrome frame | **Besar**: panggung, lubang peluru, pistol, ajudan, tirai terlihat; caption tidak menimpa | Crop & zona aman |
| 2860 · CCTV | Monitor menabrak headline | Keluarga `screen-demo`: bezel + bilah jendela + isi layar di-crop | **Besar**: tampilan CCTV terbaca sebagai layar; label "TAMPILAN LAYAR" | Keluarga komposisi ke-9 |
| 3870 · Sidang | Satu template (judul atas, art tengah, caption bawah) | `split-evidence`: rel bukti kiri 372px + stage kanan | **Besar**: dua kubu + gelembung + palu tampil di stage kanan; headline di rel; caption dibatasi ke kanan rel | Keluarga komposisi split + caption offset |
| 4330 · Vonis awal | Art full-bleed di belakang headline | `archival-sequence`: plate arsip berbingkai ivory + footer PLATE 01 | **Besar**: papan vonis terbaca utuh; baris Ferdy Sambo tidak lagi terpotong; plate & caption terpisah | Keluarga archival + crop y 640–1567 |
| 365 · Jessica | Rail headline menimpa foto | Foto full-screen di atas headline; identitas arsip + kredit utuh | **Sedang–besar**: foto dominan; rel tidak lagi memotong nama/kredit | z-index cue foto + perbaikan lapisan |

Metrik piksel (identik resolusi/frame, `scripts/compare-images.py`, `out/v2-benchmark/metrics.csv`):

| Scene | Mean abs diff | Piksel berubah (>24/255) |
|---|---|---|
| Magelang 375 | 9.30% | 12.81% |
| Perintah 705 | 12.35% | 19.12% |
| Skenario 1045 | 11.80% | 30.35% |
| CCTV 2860 | 11.37% | 20.62% |
| Sidang 3870 | 13.58% | 24.57% |
| Vonis awal 4330 | 18.00% | 33.24% |
| Jessica 365 | 9.36% | 21.65% |

Montase: `docs/before-after-v2-1.jpg`, `docs/before-after-v2-2.jpg`. Semua frame after dirender ulang
dari sumber terbaru setelah perubahan terakhir. Inspeksi manual dilakukan pada montase dan still
benchmark tambahan (lihat `docs/VISUAL-QA.md`).

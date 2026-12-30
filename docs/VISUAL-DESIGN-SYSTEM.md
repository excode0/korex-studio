# korex Visual Design System v2

## Prinsip
Satu merek, banyak bahasa visual, satu pengalaman sinematik. Setiap adegan punya alasan naratif;
tidak ada satu template untuk semua bab.

## 1. Palet (`src/remotion/premium/tokens.ts` + `art-direction.ts`)
| Peran | Token | Nilai |
|---|---|---|
| Penekanan peringatan | `crimson` | `#D83B4B` |
| Latar sinematik | `ink` / `inkDeep` / `panel` | `#0A0D12` / `#06080C` / `#121821` |
| Tipografi utama | `ivory` | `#F4F0E8` |
| Bidang arsip | `paper` / `paperInk` | `#E8E1D2` / `#1A1712` |
| Chrome, garis, motif utama | `gold` | `#D9B44A` |
| Data & node sekunder | `teal` | `#48B9A7` |
| Data sekunder | `slate` | `#8993A3` |

Seluruh 50 konten memakai palet benchmark Sambo/Angeline yang sama dari `getArtDirection()`
(`art-direction.ts`). Warna identitas per-kasus, backdrop berbeda, dan pergantian palet berdasarkan genre
tidak dipergunakan lagi. Variasi visual hidup pada bentuk dan animasi diagram SVG khas tiap konten.
Larangan gradient tetap divalidasi `scripts/validate-content.mjs`.

## 2. Tipografi (dimuat lewat `@remotion/google-fonts`)
- **DM Serif Display** (`400`): headline editorial dan judul bab.
- **Manrope ExtraBold** (`800`): label display, angka penekanan, caption.
- **Inter** (`400/600`): body, keterangan cue.
- **IBM Plex Mono** (`500/700`): label tanggal, HUD hari, tag media, kredit, plate, meta.

Skala: headline 94/84/74 (tunggal) · rail 52/44 · caption 64/56/48 · chip tanggal 26 · tag media 17–20.

## 3. Zona aman kanvas 1080×1920
- HUD: y 24–150 (progress, tag bab, penghitung hari).
- Headline: y 210–560.
- Stage seni: y 566–1500 (kecuali `fullbleed-doc`).
- Cue placeholder: kartu ringkas di atas caption (bottom 286).
- Caption: bottom 84–88 (naik ke 372 saat foto arsip full-screen aktif).

## 4. Sembilan keluarga komposisi (`src/lib/layout.ts` → dirender `scenes.tsx`)
| Keluarga | Dipakai untuk | Tata letak nyata | Chrome |
|---|---|---|---|
| `cinematic-wide` | kronologi default | headline atas, stage 1000×900 berbingkai (crop y 700–1800) | frame + tick emas + tag media |
| `fullbleed-doc` | prolog, penghormatan, suasana | seni memenuhi kanvas (crop y 280–1720), headline lower-third di piring solid | tanpa bingkai |
| `split-evidence` | sidang, interogasi, bukti | rel headline 372px kiri + stage 640×900 kanan | frame + tick emas |
| `typography` | vonis, sumber | headline tengah besar + rule emas + stage plate di bawah | plate ivory |
| `technical-visualization` | peta, diagram | latar grid blueprint + stage 980×880 + bracket teal | blueprint |
| `mixed-media` | kolase | gambar di atas mat kertas miring −1.1° + selotip | paper |
| `close-up` | detail naratif | crop dekat penuh lebar (1080×980) | none + tag media |
| `archival-sequence` | arsip, papan vonis | plate arsip ivory berbingkai + footer `PLATE 01` | plate |
| `screen-demo` | CCTV, layar | bezel + bilah jendela (titik crimson/gold/teal) + garis layar | screen |

Untuk 47 konten premium, `src/remotion/premium/art-direction.ts` memakai satu art direction kanonik
benchmark Sambo/Angeline: palet yang sama, chrome grid/contour/corner-tick, headline serif, dan transisi
`dip-to-black`. Variasi hanya pada varian panggung (`hero`/`split`/`document`/`timeline`/`photo`) dan
diagram SVG khas masing-masing konten. Tiga dossier penuh memakai komponen benchmark yang sama.

## 5. Gerak sinematik (`scenes.tsx`)
- Kamera dari spec: `static` (default), `slow-push` (1.0 → 1.035), `pan` (±18px) — semua `interpolate`
  deterministik berbasis frame, tanpa spring acak.
- Transisi premium mengikuti art direction kanonik: `dip-to-black` (12f).
- Tempo per kasus lewat `pacing` di `manifest.json`: `wordsPerSecond`, `extraSec`, `photoHoldSec`, `placeholderHoldSec`, `cueGapSec`, `tailSec`, `maxCuesPerChapter`. Kasus Duren Tiga: 2,5 kata/detik, foto nyata 3,4 dtk, jeda antar aset 0,5 dtk, maksimal 3 aset per bab, dan semua transisi `dip-to-black`.
- Event adegan mengikuti `narrationProgress` berbobot kata (`lib/timing.ts`), sehingga aksi jatuh pada
  kalimat yang tepat.
- Tidak ada zoom global, bounce, atau elemen mengambang dekoratif.

## 6. Tier ilustrasi & aturan SVG
- **Tier 1 — primitif**: garis, node, panah, bidikan sudut (chrome stage, penanda peta).
- **Tier 2 — diagram teknis**: `MapScene`, blueprint grid, monitor CCTV, papan vonis (SVG terkontrol,
  viewBox 1080×1920, stroke token 2/3/5/8).
- **Tier 3 — objek kompleks** (manusia, mobil, pistol): memakai `Figure` dan aset bespoke yang sudah
  diproposisikan; bukan piktogram sederhana. Kebutuhan foto nyata tetap dipenuhi lewat foto arsip Commons;
  bila foto belum ada, tampil **kartu placeholder eksplisit**, bukan ilustrasi yang menyamar sebagai foto.
- Semua art memakai `viewBox` + `preserveAspectRatio` (`slice`/`meet`) sesuai layout; tidak ada distorsi.
- Setiap stage memberi label media jujur: `ILUSTRASI REKONSTRUKSI · BUKAN FOTOGRAFI`,
  `VISUALISASI TEKNIS · BUKAN FOTOGRAFI`, `PLATE ARSIP`, dll.

## 7. Caption
Satu chunk = 5 kata / ±26 karakter (pemecah di `lib/story.ts`), font turun untuk chunk panjang, piring
solid gelap dengan garis atas emas, highlight hanya pada kata kunci (emas + garis bawah crimson).
Tidak ada animasi per kata.

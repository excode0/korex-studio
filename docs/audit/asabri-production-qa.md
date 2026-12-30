# Production QA — Korupsi pengelolaan dana PT Asabri (asabri)

Tanggal: **22 Desember 2026**. Status: **siap review** (bukan rollout ke konten lain).
Dokumen ini adalah catatan QA produksi Phase 4 untuk `asabri`. Register:
`asabri-source-register.md`; audit faktual: `asabri-factual-audit.md`.

## 1. Output

| Item | Nilai |
|---|---|
| Berkas | `out/korex-asabri.mp4` |
| Ukuran | 23.328.586 byte (23,3 MB menurut log Remotion) |
| Komposisi | `KorexVertical`, 1080×1920, 30 fps, props `{slug: "asabri"}` |
| Frame | 5.276 frame (log render `Encoded 5276/5276`) |
| Durasi estimasi | 175,9 detik (`manifest-narasi.json: totalSeconds`) — di bawah target 3 menit |
| Audio | Tidak ada (sesuai desain; `audioAvailable=false`, timing word-paced 2,9 kata/detik) |
| Surat props | `out/asabri-props.json` = `{"slug": "asabri"}` |

Catatan verifikasi media: `ffprobe` tidak tersedia di PATH mesin ini, jadi metadata stream
diambil dari log render Remotion + `manifest-narasi.json`, bukan dari ffprobe.

## 2. Pemeriksaan otomatis (dijalankan 22 Des 2026)

| Pemeriksaan | Perintah | Hasil |
|---|---|---|
| Tipe TypeScript | `npm run typecheck` | **LULUS** (tanpa output error) |
| Validasi konten | `npm run validate` | **LULUS** — 50 kasus, 349 item aset, 211 foto nyata, 238 sumber, bab SUMBER terakhir, tanpa gradient |
| QC timeline/cue | `npm run qc` | **LULUS** — 456 bab; 4 peringatan lama di kasus lain (jonbenet, lindbergh, ozora, tokyo-sarin), bukan Asabri |
| Hari kalender | `npx tsx scripts/validate-case-days.ts asabri` | **0 masalah** — prolog/bab-1..5/vonis/sesudahnya OK, sumber SKIP by design |
| QA visual global | `npm run qa:visual` | **GAGAL global (80 error lama)**, tetapi **tidak ada error `asabri`** (difilter dengan Select-String: hanya header ringkasan). Error lama datang dari spec Sambo (transisi `wipe`/`flash-cut`/`push-through`) dan layout generik y=500 di kasus lain. |
| Ekspor manifest | `npm run manifests` | 50 konten, 456 bab, foto 572, placeholder 245; registry 349 entri (211 verified) |

`npm run lint` tidak dipakai (perintah `next lint` interaktif di repo ini).

## 3. Inspeksi still (out/asabri-stills/)

Stills dirender pada ±72% tiap bab dan dibaca visual:

| Berkas | Frame | Isi | Catatan QA |
|---|---:|---|---|
| `01-prolog.png` | 237 | Gedung Asabri + 3 kalimat hook + timeline | Lulus. Kredit CC BY 3.0 dan label konteks tampil. |
| `02-bab1.png` | 795 | Kartu aliran dana + foto Bursa Efek | Lulus. Foto bursa 794×396 tampil sebagai plat konteks kecil (tidak diperbesar penuh). |
| `03-bab2.png` | 1390 | Kartu audit BPK Rp22,78 T + strip sidang | Lulus setelah strip digeser turun (top 1020→1120, catatan 1208→1320) untuk mengurangi void. |
| `04-bab3.png` | 1994 | Amar PN tujuh baris, Heru NIHIL | Lulus. |
| `05-bab4.png` | 2588 | Perubahan vonis PT DKI | Frame ini tepat di transisi caption (fade-in 8 frame) sehingga caption tampak kosong; diverifikasi dengan frame lain (lihat bawah). |
| `05b-bab4-late.png` | 2700 | Bab 4 akhir + caption jurnal | Lulus: caption baris jurnal tampil; catatan kaki “salinan belum diakses” tampil. |
| `05c-bab4-mid.png` | 2350 | Bab 4 tengah | Setelah perbaikan `lineStarts`, baris Adam/Sonny/Bachtiar muncul sinkron; Hari fading-in saat namanya disebut. |
| `06-bab5.png` | 3248 | Nihil Benny/Heru + 12 inkrah | Lulus. |
| `07-vonis.png` | 3915 | Ringkasan amar + stempel INKRAH | **Diperbaiki:** stempel semula (y=1006) menimpa footer; dipindah ke y=935 dan footer terbaca penuh. |
| `08-sesudahnya.png` | 4489 | Gedung + metrik pemulihan | Lulus. |
| `09-sumber.png` | 5098 | Bab SUMBER (5 sumber + “+13 sumber lain”) | Lulus; total klaim 18 sumber di footer. |

### Perbaikan selama QA (hanya folder Asabri)

1. **Stempel Vonis** (`dossier/scenes.tsx`): `y 1006 → 935`, `x 600 → 620` agar tidak menimpa
   kalimat footer perbedaan Rp22,78 T vs Rp19,97 T.
2. **Posisi strip Bab 2** (`dossier/scenes.tsx`): strip sidang `top 1020 → 1120`, catatan Ilham
   `1208 → 1320`.
3. **Sinkronisasi baris** (`dossier/primitives.tsx` salinan Asabri): `lineStarts()` sekarang
   mengembalikan start per-chunk (`chunkStarts`) agar `atWord()` mengindeks dengan benar.
   Pola yang sama ada di primitives Angeline/Sambo dan **tidak diubah** (di luar lingkup;
   dicatat untuk review/rollout).

## 4. Kepatuhan visual

- Tidak ada gradient di komponen Asabri (validator lulus).
- Semua kartu dokumen berlabel visualisasi/ringkasan, bukan salinan resmi.
- Dua foto berlisensi dengan label konteks + kredit + lisensi di layar:
  Gedung Asabri (Akhmad Fauzi, CC BY 3.0) dan Bursa Efek Indonesia (CC BY-SA 4.0).
- Tidak ada foto terdakwa, ruang sidang, korban, atau rekonstruksi peristiwa.
- Pidana nihil selalu disertai alasan Jiwasraya dan besaran uang pengganti.
- Kerugian negara (Rp22,78 T) tidak pernah dicampur dengan uang pengganti (Rp19,97 T).

## 5. Batasan yang diketahui (untuk reviewer)

1. **Tidak ada audio/VO.** Seluruh durasi adalah estimasi word-paced; lipsync belum ada.
2. **Angka 19 tahun Lukman/Jimmy adalah satu sumber** (jurnal yang mengutip putusan MA).
   Naskah dan visual sama-sama memberi atribusi dan catatan “salinan belum diakses langsung”.
3. **Status “12 terpidana inkrah” dan total Rp19,97 T** berasal dari satu laporan Bisnis
   5 Juli 2025 (akses langsung 403). Pemetaan nama/vonis final ke-12 orang tidak lengkap dan
   tidak dikarang di naskah.
4. **Teks putusan primer tidak dapat diunduh langsung** (403/index-only); verifikasi silang
   dilakukan lewat BPK, Antara, Detik, CNN, Bisnis, Kompas, kumparan, dan jurnal.
5. **Foto Bursa Efek hanya 794×396.** Dipakai sebagai plat konteks kecil; jangan diperbesar
   penuh layar pada rollout tanpa aset lisensi yang lebih baik.
6. **Ruang negatif besar di bawah kartu** pada bab-bab kartu (Bab 2–5, Vonis) mengikuti pola
   dossier Angeline; still 72% memperlihatkannya dengan jelas. Ini keputusan gaya yang perlu
   dinilai reviewer, bukan error layout (tidak ada teks terpotong/tumpang tindih selain yang
   sudah diperbaiki di atas).
7. **`npm run qa:visual` global tetap gagal** karena error lama di luar Asabri (Sambo + kasus
   generik). Perlu keputusan terpisah bila ingin diperbaiki sebelum rollout.

## 6. Berkas yang dibuat/diubah untuk konten ini

- Audit: `docs/audit/asabri-source-register.md`, `asabri-factual-audit.md`, dokumen ini.
- Naskah/seed: `src/content/kriminal/asabri/chapters.json`, `story.md`, `manifest.json`
  (seed dibangun via `scripts/build-case-seed.ts`), `manifest-narasi.json`, `manifest-visual.json`.
- Visual: `dossier/{tokens,photos,primitives,scenes,index}.tsx/ts`, `spec-visual.ts`,
  `visual-direction.json`, `media.manifest.json`.
- Registrasi: `src/content/registry.ts` menambah `DOSSIER_SCENES["asabri"]` dan
  `BESPOKE_SPECS["asabri"]`.
- Aset: `public/assets/photos/asabri/gedung-asabri.jpg`, `gedung-bursa-efek.jpg`.
- Output: `out/korex-asabri.mp4`, stills di `out/asabri-stills/`, props `out/asabri-props.json`.

Konten `kasus-duren-tiga-sambo` dan `angeline-bali` tidak diubah pada pekerjaan ini.

## 7. Rekomendasi reviewer

Nilai tiga hal sebelum rollout ke 47 konten lain:

1. Apakah pola dossier (kartu dokumen + ruang negatif + tanpa audio) diterima sebagai standar?
2. Apakah perlakuan satu-sumber (19 tahun; 12 inkrah/Rp19,97 T) cukup hati-hati?
3. Apakah perbaikan `lineStarts` (per-chunk) pada salinan Asabri perlu di-port ke
   primitives Sambo/Angeline, atau dibiarkan sebagai variasi per konten?

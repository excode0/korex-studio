# Laporan upgrade 3 konten dossier — 22 Desember 2026

Cakupan disepakati: `kasus-duren-tiga-sambo`, `angeline-bali`, `asabri` (voice `senja`).
47 konten lain tidak disentuh dalam sesi ini; template upgrade-nya kini tersedia
(chapters.json → generate-vo → sync-vo-timing → daftarkan di `src/lib/audio.ts`).

## Masalah yang ditemukan

1. **VO sambo usang.** `public/vo/kasus-duren-tiga-sambo/*` dan `data/timing.json` lama
   berasal dari naskah versi sebelumnya (7 bab kronologi, teks berbeda dari `chapters.json`
   saat ini; ada sisa berkas yatim `bab-6/bab-7`). Semua unit tidak cocok teksnya — diregenerasi `--force`.
2. **Audio tidak terhubung sama sekali.** Tidak ada komponen `<Audio>` di `src/remotion`:
   VO, backsound (`public/assets/backsound/`), dan SFX tidak pernah masuk render.
3. **Durasi bab murni estimasi kata**, termasuk prolog (hook tidak punya jalur `audioSec`).
   Ekor cue foto juga menambah jeda senyap di atas durasi audio.
4. **SFX belum ada**; `generate-vo.ts` menimpa satu `data/timing.json` untuk semua slug.
5. **Footage video: tidak ada** — dan pencarian khusus footage asli (lihat bawah) tidak menemukan
   materi berlisensi bebas.

## Yang diperbaiki / ditingkatkan

| Area | Perubahan |
|---|---|
| VO | Regenerasi sambo (`--force`, teks = chapters.json kini) + generate baru angeline-bali & asabri, voice `senja`, model simba-3.5. File: `public/vo/<slug>/{prolog,bab-1..5,vonis,sesudahnya}.mp3/.marks.json`, `cache.json`, `timing.json`. Berkas yatim sambo bab-6/bab-7 dihapus. |
| Timing | `scripts/sync-vo-timing.mjs`: durasi audio asli (+jeda) → `hookAudioSec`, `milestones/premiumChapters.audioSec`, `verdict/aftermath.audioSec` di manifest ketiga konten. Prolog kini mendukung `hookAudioSec` (`src/content/types.ts`, `src/lib/story.ts`). Bila audio asli ada, ekor cue tidak lagi menambah durasi (`chapterFrames`). |
| Backsound | Registri `src/lib/audio.ts`: sambo = `09-Dark-Scape.mp3` (0.16), angeline = `01-Sad-Cinematic-Full-Track.mp3` (0.12), asabri = `…17-Pads.mp3` (0.15); loop, fade-in 2 dtk, fade-out 4 dtk terakhir, di bawah VO. |
| SFX | Paket baru `public/assets/sfx/` (10 mp3 + `sfx-manifest.json`). 9 efek disintesis deterministik oleh `scripts/generate-sfx.py` (seed tetap; lisensi karya sendiri); `camera-shutter.mp3` dari Wikimedia Commons CC0 (Smial, dipotong 0.42 dtk + mp3). Cue per bab dari `visual-direction.json` dipetakan di `SFX_CUES`; stamp/gavel di frame 20, cue lain frame 6 (selaras animasi stempel). Kenney.nl CC0 ditolak (HTTP 403) — dicatat di manifest SFX. |
| Integrasi Remotion | `src/remotion/scenes.tsx`: `<Audio>` VO per `Sequence` bab (selain `sumber`), backsound global, SFX per cue. Berfungsi di render CLI dan Player. |
| Foto nyata | Manifest asabri: item Gedung BEI kini punya `imageUrl` Commons terverifikasi (CC BY-SA 4.0, sama dengan foto lokal `gedung-bursa-efek.jpg`). Foto lain yang tidak ada di Commons tetap placeholder berlabel — sengaja, sesuai prinsip dossier (tanpa foto korban/terdakwa). |
| Dokumentasi | `media.manifest.json` ketiga konten: field `audio` + `footageAsliSearch`. `visual-direction.json`: catatan audio diperbarui. README: catatan audio diperbarui. |

## Footage asli — hasil pencarian (permintaan: footage asli peristiwa, bukan generik)

Dicari 22 Des 2026 di Wikimedia Commons (kategori `Ferdy Sambo` = hanya 4 foto, 0 video;
kategori Supreme Court of Indonesia/Sanur = 0 video; pencarian `filetype:video` untuk
Sambo/Duren Tiga/Mahkamah Agung = 0 hasil; kueri lain dibatasi 429 oleh server) dan
Internet Archive (item sidang Sambo tanpa licenseurl/rights — upload TV/stream; Engeline/Asabri = 0).
**Tidak ditemukan footage asli ketiga peristiwa dengan lisensi bebas**, jadi tidak ada footage
yang ditempelkan ke video. Footage konferensi pers/sidang milik media memang ada di portal TV
tetapi berhak cipta — tidak diunduh. Spesifikasi akuisisi lisensi per konten dicatat di
`footageAsliSearch` pada media.manifest.json. Visual tetap foto arsip berlisensi + ilustrasi
berlabel `ARSIP LOKASI`/`VISUALISASI DOKUMEN` — tidak ada footage generik yang menyamar sebagai peristiwa.

## Durasi akhir (VO asli)

| Slug | VO+koma (detik) | Catatan |
|---|---|---|
| kasus-duren-tiga-sambo | 213,5 | Target editorial ±180 dtk terlampaui — naskah chapters.json memang lebih panjang; tidak dipangkas dalam sesi ini |
| angeline-bali | 211,2 | idem |
| asabri | 245,4 | idem (bab-2 padat angka) |

## Validasi yang dijalankan (hasil aktual)

- `npm run validate` — LULUS (50 kasus, foto 212, sumber 238).
- `npm run typecheck` — LULUS (tanpa output error).
- `npm run manifests` — manifest-narasi/visual + docs/manifests regenerated sinkron.
- `npm run qc` — LULUS (4 peringatan lama soal momen foto pendek di kasus lain, bukan 3 konten ini).
- `npx remotion compositions` — KorexVertical 1080×1920 @30fps terdaftar.
- Still render frame 800 (sambo bab-1), 600 (angeline bab-1), 600 (asabri bab-1) → `out/qc/*.png`, diinspeksi visual: bersih, kredit foto tampil.
- Render segmen MP4: sambo frame 0–450 dan vonis 5329–5479. Stream audio AAC stereo ada;
  decode WAV → RMS −24,7 dBFS, peak −6,7/−8,8 dBFS (VO+backsound+SFX benar-benar termux, bukan senyap).
- `npm run lint` — TIDAK dijalankan sampai selesai: proyek belum punya konfigurasi ESLint
  (`next lint` meminta setup interaktif; kondisi bawaan proyek, bukan akibat perubahan ini).

## Sisa keterbatasan

1. Footage video asli berlisensi belum diperoleh (butuh akuisisi dari pemilik hak) — placeholder berlabel tetap.
2. 47 konten lain masih senyap/generik; butuh `chapters.json` + VO + dossier per konten.
3. Sinkron caption masih proporsional per bab (chunkStarts), belum memakai word-marks Speechify per kata.
4. Durasi VO melebihi target 180 dtk pada ketiga slug — perlu pemangkasan editorial naskah bila target itu wajib.
5. Token Speechify berada di `.env` lokal — pastikan `.env` tidak ter-commit/terbagikan.

## Addendum — perbaikan visual (22 Des 2026, sesi lanjutan)

Audit visual berdampingan (still tengah-bab `out/qc/grid/` vs `out/qc/grid2/`) menemukan:
angeline/asabri didominasi PaperCard krem berulang dengan ~400px bawah kosong dan tanpa
diagram/foto di bab 3–vonis; sambo sendiri punya momen sepi saat reveal VO berikutnya belum tiba.

Perbaikan:
- **Angeline** (`dossier/graphics.tsx` baru): `YardPlanDiagram` (denah halaman abstrak berlabel
  "BUKAN DENAH FAKTUAL") + `DayCountStrip` 25 hari di bab-3; `CassationSteps` PN→PT→MA menggantikan
  strip polos di vonis; `ScalesDiagram` + `DateStrip` di bab-5; `DateStrip` laporan 15.00→19.30 di bab-2.
  Typo "MEGAWEA" → "MEGAWE" (3 tempat) diperbaiki.
- **Asabri** (`dossier/graphics.tsx` baru): `SentenceBars` bar masa vonis di bawah kartu bab-3;
  `BandDumbbells` PN→PT di bab-4 (menggantikan slope chart yang labelnya tumpang-tindih — percobaan
  pertama, direvisi setelah still diperiksa); `RecoveryBars` (Rp22,78 T vs Rp19,97 T; realisasi
  "sebagian kecil" digambar arsir tanpa angka karena sumber tidak menyebut angka) di bab-5 & sesudahnya;
  `DateStrip` audit 2021 di bab-2 dan alur PN→inkrah di vonis; flow-box Gaji→Iuran→Penempatan di bab-1.
- **Sambo**: pita tanggal persisten (prolog, bab-1, bab-3) + panel timbangan "hukuman mati → seumur hidup"
  di vonis, mengisi jeda antar-reveal.

Verifikasi ulang sesi ini: still frame yang sama dirender ulang dan diinspeksi
(`out/qc/grid2/`), `npm run validate` LULUS, `npm run typecheck` LULUS, `npm run qc` LULUS.

## Addendum 2 — penyamaan primitives ke standar sambo (22 Des 2026)

Keluhan pengguna: garis merah di kiri layout dan foto tanpa padding seperti sambo.
Akar masalah: `primitives.tsx` angeline/asabri masih versi lama, sedangkan sambo sudah berevolusi.

Disamakan di kedua folder (`dossier/primitives.tsx` + `tokens.ts`):
- **Board**: garis merah kiri 8px + inset shadow berat dihapus (di sambo memang sudah
  dikomentari); diganti dekorasi sambo — kontur lingkaran, garis dashed, tanda sudut & tick tepi.
- **PhotoPlate**: padding frame 12px (panel + border + inner overflow) seperti sambo,
  sudut emas, filter sambo (grayscale .38/brightness .82/saturate .82), label/kredit/note berborder.
  Pemakaian full-bleed (`x=0 w=1080`) di prolog & sesudahnya diubah menjadi inset `SAFE.left/width`.
- **PaperCard**: spine merah kiri dihapus; tekstur dot pattern + outline shadow seperti sambo.
- **CaptionTrack**: gaya sambo — caption karaoke per-chunk rata tengah di panel gelap
  (sebelumnya label "NARASI" + teks baris penuh rata kiri).
- **Stamp**: border ganda sambo (border + outline offset + inner border).
- **Tokens**: palet diselaraskan ke sambo (ink/paper/crimson/gold/slate).
- **Bug `lineStarts` angeline** diperbaiki (mengembalikan start per-chunk untuk `atWord`),
  dan `atWord` mendapat fallback lintas-chunk seperti sambo.

Verifikasi: still prolog/bab-1/bab-3/sesudahnya dirender ulang (`out/qc/grid3/`) dan diinspeksi —
garis merah hilang di kedua konten, foto berpadding frame + sudut emas, caption tengah per-chunk.
`npm run validate` LULUS, `npm run typecheck` LULUS, `npm run qc` LULUS.

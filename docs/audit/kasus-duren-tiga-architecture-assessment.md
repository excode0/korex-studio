# Architecture Assessment — korex-studio (Phase 0)

Penilaian singkat arsitektur yang ada sebelum refactor PROMP.md. Ruang lingkup: pipeline konten
Sambo di dalam monorepo Next.js + Remotion (50 kasus; Sambo = kasus referensi bespoke).

## Peta pipeline saat ini

```
src/content/kriminal/kasus-duren-tiga-sambo/manifest.json   ← SEED (milestones+premiumChapters+verdict+aftermath)
  └─ src/content/index.ts (registry ALL_CASES, digenerate skrip migrasi)
       └─ src/lib/story.ts buildChapters()                  ← bab = prolog + kronologi + vonis + sesudahnya + sumber
            ├─ src/lib/timing.ts                            ← durasi ESTIMASI kata-per-chunk (belum ada audio)
            ├─ src/lib/director.ts + layout.ts              ← spec visual per bab (komposisi/kamera/transisi)
            │    └─ spec-visual.ts (Sambo, bespoke)         ← registry adegan src/content/registry.ts
            ├─ src/remotion/scenes.tsx (KorexVertical)      ← HUD/caption/tipografi/foto cue/transisi
            │    ├─ src/remotion/art/components/*           ← Figure, RoomInterior, HouseExterior, CctvMonitor, …
            │    └─ adegan-*.tsx (15 berkas Sambo)           ← satu bab satu berkas
            └─ scripts/export-manifests.ts                  ← manifest.json/-narasi/-visual per kasus (generatif)

Root.tsx: satu composition KorexVertical 1080×1920 @30fps; durasi dari totalFrames() (estimasi).
Scripts: dev/build/lint(next lint)/typecheck/validate(validate-content.mjs)/qc/qa:visual/manifests/frames-for/render.
Baru sesi ini: scripts/validate-case-days.ts (validasi hari kalender).
```

## Kekuatan yang dipertahankan

1. **Deterministik & typed**: semua animasi dari frame/progres eksplisit; `tsc --noEmit` ketat; QC mesin
   (`scripts/qc.ts`) memvalidasi timeline, cue, kredit foto, registry aset.
2. **Pemisahan data ada**: seed (data cerita mentah) terpisah dari manifest generatif (narasi/visual) —
   mendekati Layer A/B/C PROMP Part 10, tinggal diformalkan (spec direktur per scene sudah per-bab
   di `director.ts`/`spec-visual.ts`).
3. **Registry konten per folder kasus** (`manifest.json` + `adegan-*.tsx` + `spec-visual.ts`) adalah pola
   bespoke yang sudah terbukti — cocok menjadi rumah deliverable Phase 2 tanpa sistem paralel baru.
4. **Validator konten** menolak gradien & struktur folder salah (baru saja menangkap regresi gradien di
   `adegan-magelang.tsx` — sudah diperbaiki ke pita warna datar).
5. **Asset registry** di manifest (212 foto terverifikasi vs placeholder berlabel ILUSTRASI) — sejalan
   dengan semangat klasifikasi aset Part 6.2, tinggal dipetakan kategorinya 1:1.

## Kesenjangan terhadap PROMP (urutan prioritas)

| # | Kesenjangan | Bukti | Dimensi PROMP |
|---|---|---|---|
| G1 | **Tidak ada pipeline audio sama sekali.** `<Audio>` tidak dipakai di mana pun; `audioSec` ada di tipe tapi selalu kosong; seluruh timing = estimasi kata (`timingSource: estimated-word-paced`). Caption tidak bisa sinkron ke VO asli. | grep `<Audio` = 0 hasil; `timing.ts` | Part 9, 11 — sound design & lipsync tidak mungkin sebelum audio ada |
| G2 | **Bug hari kalender** vonis/sesudahnya/sumber (warisan day bab terakhir). | `story.ts:255,262`; validator sesi ini | Part 3 |
| G3 | **Sumber seed tidak tertelusur** (URL beranda; Wikipedia sebagai satu-satunya URL spesifik). | `manifest.json > sources` | Part 2.3, 13 |
| G4 | **Narasi masih kronologi lurus repetitif** (bukan struktur act investigatif); beberapa tanggal/klaim salah (daftar di factual-audit). | `premiumChapters` | Part 4, 5 |
| G5 | **Klasifikasi aset Part 6.2 belum ada di skema** — spec direktur hanya punya `medium` 4 nilai; belum ada REAL_FOOTAGE/COURT_DOCUMENT/MAP/DATA_VIZ per scene, dan mayoritas visual masih SVG ilustrasi (foto hanya sebagai sisipan cue). | `director.ts` SceneSpec | Part 6 |
| G6 | **Caption = chunk kata besar** di semua bab (sistem headline/caption Part 8 belum dipisah; bukti: caption bar bawah selalu tampil penuh). | `scenes.tsx` CaptionBar | Part 8 |
| G7 | **Tidak ada `story.md/chapters.json/visual-direction.json/media.manifest.json/content.json/lipsync.json`** — deliverable Part 13 belum ada dalam bentuk apa pun (manifest generatif sekarang adalah turunan render, bukan dokumen produksi). | `docs/` belum ada sebelum sesi ini | Part 13 |
| G8 | Satu composition untuk 50 kasus — aman, tapi metadata produksi per-kasus (tanggal verifikasi, versi naskah) belum punya tempat. | `Root.tsx` | Part 10, 13 |

## Rekomendasi jembatan (tanpa arsitektur paralel)

1. **Pertahankan** registry folder-per-kasus & pipeline yang ada; tambahkan dokumen produksi
   (`story.md`, `chapters.json`, `visual-direction.json`, `media.manifest.json`) **di folder kasus yang sama**
   sebagai sumber kebenaran editorial, lalu turunkan `manifest.json` seed darinya (bukan sebaliknya).
2. **Skema**: perluas `SceneSpec` dengan klasifikasi aset Part 6.2 + referensi register
   (`docs/audit/...-source-register.md`) — kompatibel mundur (field opsional).
3. **Hari**: tambah `eventDate` ISO per bab di seed; `day` diturunkan di `story.ts`;
   `scripts/validate-case-days.ts` menjadi gerbang QC (saat ini sengaja exit 2 untuk Sambo — target Phase 2: 0).
4. **Audio**: putuskan di Phase 2 apakah VO direkam (pipeline `audioSec` + `<Audio>` + lipsync words)
   atau tetap estimasi dengan disclaimer produksi; jangan setengah jalan.
5. **Urutan**: audit (sesi ini) → editorial rewrite + storyboard per scene (Part 4–6) → refactor skema
   minimal di atas → implementasi adegan yang berubah → QC + render + QA report.

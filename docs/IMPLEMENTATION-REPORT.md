# Laporan Implementasi v2 — korex Cinematic Storytelling Engine

Audit kegagalan before/after: `docs/FAILURE-AUDIT.md`. Sistem desain: `docs/VISUAL-DESIGN-SYSTEM.md`.
Direktur: `docs/AI-DIRECTOR.md`. Aset: `docs/ASSET-INTELLIGENCE.md`. QA & benchmark: `docs/VISUAL-QA.md`.

## Peta deliverable
| Deliverable §17 | Letak |
|---|---|
| 1–2. Audit kegagalan + akar penyebab | `docs/FAILURE-AUDIT.md` |
| 3. Peta arsitektur | laporan ini (§Arsitektur) |
| 4. Visual Design System | `docs/VISUAL-DESIGN-SYSTEM.md`, `src/remotion/art/tokens.ts` |
| 5. AI Visual Director | `docs/AI-DIRECTOR.md`, `src/lib/director.ts`, `src/lib/layout.ts` |
| 6. Asset Intelligence | `docs/ASSET-INTELLIGENCE.md`, `src/lib/manifest.ts`, `scripts/visual-qa.ts` |
| 7. SVG / ilustrasi | `src/remotion/art/{sambo-scenes,NoirArt}.tsx` (token, crop, proporsi) |
| 8. Cinematic Motion | `src/remotion/scenes.tsx` (`cameraStyle`, `SceneTransition`) |
| 9. Timeline/sinkron narasi | `src/lib/timing.ts`, `src/lib/story.ts` (model kata + `audioSec`) |
| 10. Visual QA | `scripts/visual-qa.ts`, `scripts/compare-images.py`, `scripts/qc.ts` |
| 11. Benchmark render | `out/v2-after/*.png`, `out/v2-before/*.png` |
| 12. Before/after | `docs/before-after-v2-1.jpg`, `docs/before-after-v2-2.jpg`, `out/v2-benchmark/metrics.csv` |
| 13. Validasi teknis | laporan ini (§Validasi) |

## Arsitektur
```
src/content/cases/*.json ──buildChapters()──▶ Chapter[] ──getSceneSpec()──▶ SceneSpec
                                                │                              │
                                                ▼                              ▼
                                     lib/timing.ts (narasi, cue)       lib/layout.ts (9 keluarga)
                                                │                              │
                                                ▼                              ▼
                       remotion/scenes.tsx: KorexVertical → Illustrated/Verdict/SourcesScene
                       ├─ ArtStage (crop viewBox + chrome + kamera)
                       ├─ HeadBlock (top/lower/rail/centered)
                       ├─ CueLayer (foto nyata full-screen | placeholder ringkas)
                       └─ CaptionBar + Hud + SceneTransition
```
Modul lama dipertahankan: 50 JSON + skema, `buildChapters`, cue sinkron-chunk, halaman Next, 15 adegan
bespoke Sambo, `@remotion/google-fonts` di `scenes.tsx`.

## Perubahan utama ronde ini
1. **Engine komposisi** (`src/lib/layout.ts`): 9 keluarga dengan geometri stage, crop, chrome, latar, dan
   label media. `scenes.tsx` dirender ulang untuk membaca tabel ini (stage berbingkai, rel split, plate
   arsip, mat kertas, layar bezel, blueprint).
2. **Token diterapkan ke frame**: literal hex di `sambo-scenes.tsx`, `NoirArt.tsx`, `scenes.tsx` dipetakan
   ke `TOKENS` (lihat `tokens.ts`); warna identitas tokoh per-kasus tetap.
3. **Visual Director menggerakkan renderer**: `composition`, `camera`, `transitionIn/out` dipakai langsung;
   spec Sambo dipetakan ulang ke keluarga yang sesuai isi adegan (mis. bab 8 CCTV → `screen-demo`,
   bab 11 sidang → `split-evidence`, bab 6 → `mixed-media`). Manifest mencatat seluruh field spec.
4. **Placeholder diperbaiki**: cue tanpa foto tidak lagi full-screen; menjadi kartu identitas ringkas di atas
   caption dengan label ILUSTRASI yang jelas. Foto arsip nyata tetap full-screen dan kini berada di atas
   lapisan headline/rel.
5. **Caption**: piring solid dengan garis emas, ukuran adaptif 64/56/48, offset khusus layout split, dan
   naik otomatis saat foto full-screen aktif.
6. **Transisi & kamera**: per bab sesuai spec; tidak ada zoom global.
7. **QA baru**: `npm run qa:visual` (spec, komposisi, stage, registry aset) dan `npm run qa:compare`
   (metrik piksel + montase). `npm run qa:visual -- --render` merender benchmark.
8. **Manifest**: `director` kini memuat `subject`, `action`, `emotion`, `transitionIn/out`.

## Yang sengaja tidak diubah / belum dikerjakan
- Tidak ada audio/TTS; `audioSec` tetap jalur opsional untuk timing audio asli. Semua timing jujur
  berlabel `estimated-word-paced`.
- 49 kasus non-Sambo tetap memakai art generik (sekarang dengan 7–8 keluarga tata letak berbeda); belum
  ada adegan bespoke per bab untuk masing-masing kasus.
- 128 aset masih placeholder (ditandai eksplisit).
- Benchmark kategori DNS/Laragon/MH370/satwa/sejarah tidak ada di katalog (katalog = 50 kasus kriminal);
  tidak ada konten yang dikarang untuk memenuhinya.
- Tidak ada git di folder proyek, sehingga audit diff berbasis bukti berkas/MD5/timestamp.

## Validasi
- `npm run typecheck` — bersih.
- `npm run validate` — LULUS (50 kasus, 340 item aset, 212 foto, 196 sumber, tanpa gradient).
- `npm run qa:visual` — LULUS (461 bab, 15 bespoke, 9 keluarga komposisi, 212/340 aset terverifikasi).
- `npm run qc` — LULUS (0 error; peringatan 0).
- `npm run manifests` — 50 manifest + summary + assets + director specs tertulis.
- `npm run build` — build Next.js sukses.
- 18 still dirender & diinspeksi (7 sebelum/sesudah + 11 benchmark tambahan); lihat `docs/VISUAL-QA.md`.

## Pembaruan struktur konten & pustaka komponen (acuan: Kasus Duren Tiga)
- Struktur konten berubah dari JSON datar ke folder per konten:
  `src/content/kriminal/{id-konten}/` berisi `manifest.json`, `manifest-narasi.json`,
  `manifest-visual.json`, dan berkas khusus konten (`adegan-*.tsx`, `spec-visual.ts`, `index.ts`).
- Pustaka komponen umum ada di `src/remotion/art/components/` (figure-default, pistol, stamp,
  speech-bubble, car-sedan, house-exterior, room-interior, gavel, cctv-monitor, candle, exhibit-card,
  stage-shell). Setiap komponen menerima koordinat, skala, rotasi, flip, opacity, dan nilai animasi
  eksplisit; tidak membaca frame sendiri. Kontrak lengkap: `docs/COMPONENT-LIBRARY.md`.
- 15 adegan Duren Tiga dipecah menjadi 15 berkas `adegan-*.tsx` dan dirakit ulang memakai komponen
  tersebut (figur manusia baru dengan varian pria/wanita/petugas, seragam, wajah, tangan, pose duduk/
  menunjuk/mengarahkan/mengangkat; pistol, palu, lantai, rumah, mobil, monitor CCTV, lilin, kartu bukti).
- Renderer, QC, manifest, dan validator membaca registry baru (`src/content/registry.ts`,
  `src/content/index.ts`); shim `src/content/cases/index.ts` dipertahankan agar impor lama tetap jalan.
- Validasi ulang: typecheck, `validate`, `qc`, `qa:visual`, `manifests`, `build` lulus; 11 still
  Duren Tiga dirender & diinspeksi di `out/v3-duren-tiga/`.

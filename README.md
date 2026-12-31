# KOREX Studio

Mesin konten vertikal **9:16** (1080×1920, 30 fps): Next.js untuk studio/pratinjau, Remotion untuk render.
**540 konten aktif — 180 per channel** (target tercapai):

| Channel | Folder render | Fokus |
|---|---|---|
| `timenull` | `out/time-null/` | Noir berkas kasus: kriminal, dunia bawah, misteri |
| `korex` | `out/korex/` | Fakta unik, sains, sejarah, alam |
| `excode` | `out/excode/` | Cara kerja teknologi, lembar teknis minimal |

Dokumen ini satu-satunya panduan utama repo. Brief perbaikan pemilik ada di `Improvement.md`; isi `docs/manifests/` adalah hasil generate (`npm run manifests`).

## Mulai

```bash
npm ci              # Node 20+
npm run dev         # http://localhost:3000 — katalog, riset, preview
```

Halaman: `/` ringkasan + pratinjau 9/channel · `/timenull|korex|excode` katalog penuh · `/criminal/<slug>` berkas riset · `/preview/<slug>` player Remotion · `/sources` daftar sumber.

## Review ringan (disarankan, tanpa compiler dev)

**Paling ringan — preview statis HTML:** buka **`preview/index.html`** dengan klik dua kali (tanpa server sama sekali).
Galeri semua konten + halaman per konten (`preview/<channel>/<slug>/`) berisi poster, daftar bab, dan video bila sudah ter-render.
Regenerasi setelah poster/render baru masuk: `node scripts/build-static-preview.mjs`.

Mode `npm run dev` meng-compile on-demand dan terasa berat di laptop RAM kecil, terutama halaman preview.
Untuk review massal, build produksi di GitHub Actions lalu jalankan server ringannya di lokal:

1. GitHub → **Actions → Build Preview → Run workflow** (repo publik = gratis).
2. Unduh artifact `preview-server`, ekstrak ke folder `preview-server/`.
3. Jalankan `node preview-server/server.js` lalu buka `http://localhost:3000/readiness` dan `/preview/<slug>`.
4. Halaman awal hanya ±118 KB; chunk player dimuat sekali per slug lalu ter-cache browser. Tekan stop (Ctrl+C) bila selesai review.

Preview per konten memakai **poster diam dulu** — Player baru dimuat saat tombol putar diklik, sehingga membuka daftar preview tetap ringan. Poster 540 konten digenerate workflow **Posters Preview** di GitHub (commit balik ke `public/posters/`); jalankan sekali dari tab Actions.
Di dalam Player tersedia **kontrol langkah frame** (±1 frame, ±1 dtk, ±5 dtk, gosok timeline) — periksa konten frame-per-frame tanpa pemutaran kontinu yang membebani perangkat.

## Gerbang kualitas (wajib lulus sebelum render)

```bash
npm run validate        # struktur 540 konten, isolasi channel, bab SUMBER terakhir
npm run editorial:gate  # FAIL harus 0 (hook, sumber, layout unik, dst.)
npm run qc              # timeline, cue foto, kredit
npm run qa:visual       # komposisi & aset jujur
npm run typecheck
npm run build
```

## Struktur tiap video

PROLOG → BAB 1..N → VONIS/JAWABAN → SESUDAHNYA → **SUMBER & RISET (selalu terakhir)** + micro-credit berjalan.
Aturan keras: durasi ≤180 detik (pengecualian historis: kasus Sambo ±186 dtk), layout unik per konten, caption kecil statis (penekanan warna hanya angka).

## Audio (selalu dari registry, jangan edit manual)

VO Speechify sinkron **word-marks** per kata — caption dan batas bab mengikuti audio asli, bukan estimasi (`src/lib/timing.ts`, data di `src/lib/vo-*.json`).

| Profil | Backsound | SFX | VO |
|---|---|---|---|
| Documentary/Investigation (timenull) | 15–20% | 20–30% | 100% |
| Mystery/Horror (timenull misteri/belum-terpecahkan) | 20–30% | 25–40% | 100% |
| Cinematic Storytelling (korex) | 20–25% | 25–40% | 100% |
| Tech Explainer (excode) | 12–20% | 20–35% | 100% |

Regenerasi: `npx tsx scripts/generate-vo.ts <slug>` lalu `node scripts/build-audio-registry.mjs`. Konten dossier lama (`kasus-duren-tiga-sambo`, `angeline-bali`, `asabri`) memakai override manual di `src/lib/audio.ts`.

## Footage

- **Foto subjek asli** dipanen dari Wikimedia Commons oleh `scripts/massgen/harvest_subjects.py`: relevan-token terhadap subjek (blur), anti-duplikat isi, dan **placeholder lebih dipilih daripada foto salah subjek**. Pemetaan foto→bab mengikuti penyebutan subjek di narasi. Jalankan: `python scripts/massgen/harvest_subjects.py [channel|slug ...]`
- **Video footage asli oleh pemilik** (tidak diunduh otomatis): taruh `src/content/<channel>/<slug>/assets/<chapterId>.mp4` (prolog, bab-1, …, vonis, sesudahnya), lalu `npm run footage:check`. Slot tanpa video memakai foto subjek.

## Render

Hasil selalu ke folder channel: `out/time-null/`, `out/korex/`, `out/excode/`. **Resume aman**: tanpa `--force`, video yang sudah ada dilewati.

```bash
npm run render:youtube                                   # semua sisa (resume otomatis)
npm run render:youtube -- --channel=korex                # satu channel
npm run render:youtube -- --only=slug-1,slug-2           # slug tertentu
npm run render:youtube -- --force                        # render ulang paksa
```

Default laptop (RAM 8 GB): 1 worker + concurrency 4 (ringan, tidak lag). `--workers`/`--concurrency` bisa dinaikkan di mesin kuat.
Status render: **54 selesai** (53 `time-null` + `platipus-deteksi-listrik` di `korex`) per akhir Des 2026.

### Render gratis di GitHub Actions

Bila repo **publik**, standard runner GitHub gratis (repo privat kena biaya menit kecil). Workflow `.github/workflows/render.yml` (12 shard × 45 video, artifact retensi 7 hari):

1. GitHub → **Actions → Render Videos → Run workflow** (pilot: channel `korex`).
2. Unduh artifact `out-<channel>-<shard>`, ekstrak `.mp4` ke `out/<channel>/` di laptop.
3. Render lokal berikutnya otomatis melewati file-file itu.

Repo privat akan kena biaya menit Actions (±$0,006/menit standard Linux, sebagian tertutup kuota bawaan); Lambda AWS ±$0,05–0,10/video. Lisensi Remotion gratis untuk individu/perusahaan ≤3 orang.

## YouTube

```bash
npm run youtube:auth       # sekali (token lokal, tidak ter-commit)
npm run youtube:metadata   # ekspor metadata per konten ke out/youtube/
npm run youtube:upload:all # upload antrean (state resume di out/youtube/.upload-state.json)
npm run youtube:schedule   # jadwal publikasi bertahap (kuota harian)
```

## Struktur folder

```
src/content/<channel>/<slug>/   manifest, layout, komponen, aset konten
src/lib/                         story/timing/audio/youtube/cases (sumber kebenaran bersama)
src/remotion/                    komposisi & scene premium
src/app/                         halaman web studio
scripts/                         gerbang, VO, render, upload (sumber kebenaran operasional)
scripts/massgen/                 mesin produksi konten massal + harvest_subjects.py
public/vo/                       VO final (dipakai render) · public/assets/ backsound+SFX
out/<channel>/                   hasil render final
out/youtube/                     metadata + state upload saja
```

Portabel antar-salin kode wajib sinkron: chunking caption ada di `src/lib/story.ts` ≡ `scripts/editorial-gate.mjs` ≡ `scripts/massgen/chunking.py`; FNV-1a registry VO ada di `src/lib/timing.ts` ≡ `scripts/build-vo-registry.mjs` ≡ `scripts/generate-vo.ts`.

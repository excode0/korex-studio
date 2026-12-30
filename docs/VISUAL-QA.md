# Visual QA & Benchmark v2 (brief §13, §15, §16)

## Perintah
```bash
npm run typecheck      # TypeScript bersih
npm run validate       # 50 kasus, sumber, foto, larangan gradient
npm run qc             # timeline, cue, kredit, manifest
npm run qa:visual      # spec direktur, komposisi, stage, registry aset
npm run qa:visual -- --render   # render 7 still benchmark ke out/v2-after/
npm run qa:compare     # metrik before/after + montase docs/before-after-v2-*.jpg
npm run manifests      # tulis ulang docs/manifests/
npm run frames -- <slug>        # daftar bab + frame + komposisi + cue
```

## Benchmark before/after (frame identik, 1080×1920, 30fps)
Baseline `out/v2-before/` dirender dari kode di awal ronde ini; `out/v2-after/` dirender ulang dari kode
final. Montase: `docs/before-after-v2-1.jpg`, `docs/before-after-v2-2.jpg`. Metrik: `out/v2-benchmark/metrics.csv`.

| Scene | Komposisi | Mean abs diff | Piksel berubah | Catatan inspeksi |
|---|---|---|---|---|
| 375 Magelang | cinematic-wide | 9.30% | 12.81% | Stage berbingkai; gunung, mobil, rute utuh; headline tidak menimpa bulan |
| 705 Perintah | cinematic-wide | 12.35% | 19.12% | Adegan terlihat penuh; placeholder "RE" jadi kartu ringkas di atas caption |
| 1045 Skenario | cinematic-wide | 11.80% | 30.35% | Panggung & lubang peluru terlihat; caption tidak menimpa figur |
| 2860 CCTV | screen-demo | 11.37% | 20.62% | Bezel + bilah jendela; monitor & DVR terbaca |
| 3870 Sidang | split-evidence | 13.58% | 24.57% | Rel kiri + stage kanan; gelembung tidak terpotong; caption tidak melintasi rel |
| 4330 Vonis awal | archival-sequence | 18.00% | 33.24% | Plate ivory; baris Ferdy Sambo terlihat |
| 365 Jessica | split-evidence + foto | 9.36% | 21.65% | Foto full-screen menutup rel; bilah identitas & kredit utuh |

## Still benchmark tambahan yang diinspeksi
- `out/v2-after/arsip-1705.png` (Sambo bab 5, archival-sequence): plate arsip + kartu placeholder.
- `out/v2-after/tekanan-2115.png` (Sambo bab 6, mixed-media): layar TV + kerumunan di atas mat kertas.
- `out/v2-after/vonis-4460.png` (Sambo vonis, typography): plate dokumen + stempel PUTUSAN di kiri bawah.
- `out/v2-after/sesudahnya-4930.png` (fullbleed-doc): lilin ter-zoom memenuhi kanvas; lower-third solid.
- `out/v2-after/angeline-90.png` (prolog generik, fullbleed-doc): rumah memenuhi kanvas.
- `out/v2-after/angeline-1531.png` (close-up generik + placeholder): kartu "EM ENGELINE MEGAPUTRI".
- `out/v2-after/bjorka-420.png` (split-evidence generik, art press).
- `out/v2-after/zodiac-866.png` (split-evidence), `zodiac-2598.png` (foto arsip full-screen).

## Temuan & perbaikan selama inspeksi
- Crop awal (y 420–1392) memotong area aksi art yang berada di y 700–1800 → crop dipindah; keluarga
  `cinematic-wide` memakai `meet` agar seluruh aksi terlihat.
- Crop `split-evidence` memotong gelembung pidato di tepi → crop dilebarkan ke seluruh lebar adegan.
- Caption pada `split-evidence` menabrak rel kiri → caption dibatasi mulai x=404.
- Tempat foto full-screen sempat berada di bawah rel headline (nama & kredit terpotong) → z-index foto dinaikkan.
- Label media pada plate arsip awalnya gelap di atas gelap → warna label dibetulkan ke ivory.
- Crop `mixed-media` memotong layar TV → crop diperluas dengan `meet`.

## Batas QA (jujur)
- Belum ada audio/TTS; semua timing `estimated-word-paced`, bukan pengukuran ucapan.
- Inspeksi visual dilakukan pada still; pemutaran video penuh (gerak & transisi) belum direview frame-by-frame.
- Katalog saat ini hanya berisi 50 kasus kriminal. Benchmark kategori di brief §15 (DNS/Laragon/MH370/
  satwa/sejarah) **tidak ada datanya di proyek ini** dan tidak dibuat-buat; yang diuji: bespoke (Sambo),
  foto arsip + placeholder (Jessica/Angeline), serta komposisi generik (Bjorka, Zodiac).

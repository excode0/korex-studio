# KOREX Studio — Audit Visual-Sync (Phase 1)

Inspeksi atas implementasi yang ada sebelum perubahan overhaul ini. Sistem yang diaudit:
komposisi `KorexVertical` 1080×1920@30 (`src/remotion/Root.tsx`, durasi via `calculateMetadata`),
perakit bab `buildChapters` (`src/lib/story.ts`), adegan `src/remotion/scenes.tsx`,
art generik `src/remotion/art/NoirArt.tsx` (10 jenis) + bespoke Sambo `sambo-scenes.tsx` (15 adegan),
data 50 JSON di `src/content/cases/`. Tidak ada trek audio sama sekali di pipeline.

| Area | Masalah saat ini (bukti) | Akar penyebab | Perbaikan (diimplementasikan pada overhaul ini) |
|---|---|---|---|
| Narration | Tidak ada audio/durasi ucapan di data maupun render; durasi bab = `kata/3.4 + 0.9` (`story.ts`). | Pipeline sejak awal caption-first (mengikuti player referensi v5 yang memakai TTS browser), bukan audio-first. | Model timing dieksplisitkan: manifest mencatat `timingSource: "estimated-word-paced"` per bab; `framesForChapter(lines, extra, audioSec?)` menerima durasi audio asli bila kelak tersedia, tanpa mengubah data lain. Tidak ada klaim presisi palsu. |
| Scene timing | Cue foto & caption berbagi chunk, tetapi chunk diberi durasi **sama rata** berapa pun panjangnya (`CaptionBar` lama) — kalimat panjang tampil terlalu cepat, kalimat pendek menggantung. Event adegan bespoke dipatok ke segmen progres bebas (`seg(p, .5, .68)`) yang ditebak per adegan, bukan ke timestamp chunk kalimatnya. | Tidak ada satu model timing terpusat; caption, cue, dan event adegan masing-masing menebak. | **`lib/timing.ts` sebagai satu-satunya rumus**: durasi chunk ∝ jumlah kata (+ jeda tanda baca), dipakai caption, cue foto, dan progres adegan (`p` kini = progres *narasi*, bukan progres frame linear). |
| Real assets | 212/340 item berfoto Commons terverifikasi; 128 sisanya placeholder inisial eksplisit. Matcher berbasis token nama sempat memicu false-positive (`Tiga hari` → tempat Duren Tiga; bukti “CCTV Duren Tiga” terpicu headline tempat) — sebagian sudah diperbaiki sesi sebelumnya. Foto full-screen memakai `objectFit: cover` tengah — wajah di tepi bingkai bisa terpotong. | Klasifikasi aset hanya implisit (tokoh/tempat/bukti); tidak ada manifest per scene yang mencatat status & alasan pemilihan. | **`lib/manifest.ts`**: manifest per bab (visualType, asset {type,status,source,license}, events bertimestamp frame, timingSource). `scripts/qc.ts` memvalidasi manifest (cue di luar bab, momen <48f, aset tanpa kredit). `objectPosition` foto diatur per jenis (tokoh: atas-tengah). |
| Illustrations | 49 kasus selain Sambo memakai 10 template generik — konsep bisa meleset (mis. template pengadilan generik untuk vonis penipuan). Sambo sudah bespoke per bab. | Bespoke per kasus memang mahal; template adalah jalan pintas yang disadari. | Sambo tetap pola acuan; manifest menandai bab generik sebagai `visualType: "motion-graphic-generic"` + `status: "needs-bespoke"` secara eksplisit (tidak disembunyikan), diprioritaskan saat menambah kasus baru. Tidak ada ilustrasi yang berpura-pura menjadi footage asli. |
| SVG | Proporsi figur piktogram (kepala kecil, lengan kurus), pistol bespoke terlalu besar & beroutline putih tebal, stroke tidak konsisten (3–14px), radius sudut campur (0 vs 20), mobil sangat sederhana. | Tidak ada design token; tiap adegan menggambar bebas. | **`art/tokens.ts`**: palet, skala stroke (1/2/3), radius, ukuran teks display. Figure & Pistol digambar ulang proporsional; stroke artefak memakai token. `viewBox` 1080×1920 + `slice` dipertahankan. |
| Captions | Ukuran font tetap 74px untuk semua chunk — chunk panjang mepet tepi; highlight fallback hanya angka. | Tidak ada adaptasi ukuran per panjang teks. | Ukuran caption adaptif per panjang chunk (74/66/58px), timing berbobot kata (lihat Scene timing), highlight selektif dipertahankan. |
| Motion | **Setiap bab** memakai zoom kamera 1.0→1.045 yang sama (`scenes.tsx`) — persis pola “random zoom/repetitive” yang dilarang brief. Banyak spring masuk berulang. | Satu preset kamera global. | Kamera kini per-jenis bab: statis untuk mayoritas, push-in lambat hanya prolog/tribute; zoom global dihapus. Enters spring hanya untuk elemen naratif (stempel, kartu), bukan dekorasi rutin. |
| Transitions | Hard cut antarhuruf bab (dapat diterima & dramatis), tetapi tanpa napas: bab baru langsung penuh teks. Tidak ada transisi motivasional selain crossfade momen foto. | Sequence polos tanpa lapisan transisi. | Dip-to-black 6 frame di batas bab (masuk+keluar) sebagai napas editorial; momen foto pertahankan crossfade; selain itu hard cut dipertahankan (lebih baik daripada transisi tak berguna). |
| Composition | Zona headline (top:250) & caption (bottom:150) tetap menimpa elemen adegan: judul papan di belakang headline (Vonis Awal lama), teks pelat “BARANG BUKTI” di belakang caption, monitor CCTV tertutup headline. | Tidak ada aturan safe-area per adegan; art digambar tanpa memikirkan zona teks. | Aturan zona didokumentasikan di tokens (headline 210–600, aksi utama 640–1380, caption ≥1620); adegan bespoke yang melanggar digeser (papan vonis, pelat bukti digelapkan & dipindah ke token surface). |

## Yang dipertahankan (tidak dirombak)

- Arsitektur data: 50 JSON + skema `types.ts` + `buildChapters` — berfungsi baik, hanya timing-nya diperbaiki.
- Sistem cue sinkron-chunk (terbukti di stills) — kini berbobot kata, bukan diganti.
- 15 adegan bespoke Sambo — dipertahankan, hanya proporsi Figure/Pistol & tokennya dirapikan.
- Larangan gradient + validator konten — diperkuat, bukan diganti.
- Halaman Next (katalog/riset/preview/sumber) — tidak berubah perilaku.

## Batas kejujuran sistem ini

- **Belum ada audio asli.** Semua timing adalah estimasi terkurasi berbasis kata/chunk (dinyatakan
  eksplisit di manifest), bukan pengukuran ucapan. Bila TTS direkam, durasi per bab tinggal
  dimasukkan lewat `audioSec` — caption & cue otomatis mengikuti proporsinya.
- Foto hanya dari Commons berlisensi (212 item). Entitas tanpa foto tampil sebagai placeholder
  inisial yang dilabeli terang — tidak pernah disamarkan sebagai foto asli.
- 49 kasus non-Sambo masih memakai art generik beranimasi; manifest menandainya
  `needs-bespoke` agar tidak diklaim selesai secara visual.

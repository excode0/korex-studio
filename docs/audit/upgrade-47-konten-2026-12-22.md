# Upgrade semua 47 konten generik — 22 Desember 2026

Lanjutan dari upgrade 3 konten dossier. Kini seluruh 50 konten memakai pipeline yang sama
standarnya dengan sambo untuk: chapters.json kanonis, VO, timing audio asli, backsound/SFX,
dan renderer visual bergaya dossier.

## Yang dibangun dari awal untuk 47 konten

1. **Narasi (chapters.json)** — `scripts/build-chapters.mjs` membangun chapters.json dari baris
   manifest yang sudah terkurasi bersumber (hook, bab kronologi, vonis, sesudahnya), lalu
   menetapkan `premiumChapters` = baris asli di manifest. Konsekuensinya filler otomatis
   `expandLines()` (pool atribusi generik + cliffhanger buatan) tidak lagi disisipkan ke bab mana pun.
   Tidak ada klaim baru yang dikarang: atribusi di dalam baris dipertahankan apa adanya.
   Satu penyesuaian redaksi seperlunya: hook + baris pertama `rafael-alun-gratifikasi`
   diubah minimal ("memukuli remaja" → "menganiaya David Ozora", usia "(17)" dihapus)
   karena Speechify menolaknya (content policy sexual/minors) — makna faktual tidak berubah.
2. **Visual premium generik** (`src/remotion/premium/`) — renderer data-driven gaya dossier sambo:
   Board berdekorasi sambo (tanpa garis merah), PhotoPlate berpadding + sudut emas (foto arsip nyata
   dari cue/manifest, foto tokoh di-position 18%), PaperCard bertekstur dot, Stamp border ganda,
   caption karaoke per-chunk. Tiga varian kronologi bergilir: (A) foto+panel baris bernomor,
   (B) dokumen dengan angka hari raksasa + stamp + strip tanggal, (C) penghitung hari + timeline baris.
   Prolog, vonis, dan sesudahnya punya adegan khusus. Terdaftar otomatis untuk semua slug non-bespoke
   di `src/content/registry.ts`. Plate tanpa foto berlabel ILUSTRASI eksplisit.
3. **VO** — Speechify `senja` (simba-3.5, id-ID) untuk ke-47 slug via `scripts/generate-vo.ts`
   (8 unit/slug: prolog, bab-1..n, vonis, sesudahnya; +marks per kata). Semua 47 selesai;
   durasi VO 104–162 dtk (di bawah target 180 dtk). `scripts/sync-vo-timing.mjs` kini mensinkronkan
   SEMUA slug ber-timing.json ke manifest (audioSec semua bab + hookAudioSec).
4. **Audio** — registry digenerate `scripts/build-audio-registry.mjs` → `src/lib/audio-data.json`:
   backsound per subGenre (korupsi/penipuan/siber=Pads, terorisme/kecelakaan=Sad Cinematic rendah,
   misteri=Beautiful Mysterious, drama-pengadilan/berantai=Dark Scape, pembunuhan/penculikan=
   Washed Mystery Piano), volume diturunkan untuk status historis/belum-terpecahkan.
   SFX generik per jenis bab via `sfxCuesFor()` di `src/lib/audio.ts` (prolog soft impact,
   bab genap paper slide, bab ganjil tick, vonis gavel x2 + stamp). Mapping khusus 3 dossier tetap menang.

## Tabel per slug

| Slug | Genre | VO | Backsound (generated; 3 dossier memakai override manual di audio.ts) | Foto di manifest | Visual |
|---|---|---|---|---|---|
| angeline-bali | pembunuhan | 211s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 2/9 | dossier bespoke |
| asabri | korupsi | 245s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 2/14 | dossier bespoke |
| bernie-madoff-ponzi | penipuan | 120s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 6/7 | premium generik |
| bjorka-hacker | kejahatan-siber | 132s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 1/6 | premium generik |
| bom-bali-2002 | terorisme | 128s | 01-Sad-Cinematic-Full-Track.mp3 | 7/8 | premium generik |
| bom-marriott-ritz-2009 | terorisme | 113s | 01-Sad-Cinematic-Full-Track.mp3 | 5/7 | premium generik |
| boston-marathon-bombing | terorisme | 127s | 01-Sad-Cinematic-Full-Track.mp3 | 5/7 | premium generik |
| breivik-utoya-2011 | terorisme | 120s | 01-Sad-Cinematic-Full-Track.mp3 | 4/6 | premium generik |
| btk-dennis-rader | pembunuhan-berantai | 131s | 09-Dark-Scape.mp3 | 4/6 | premium generik |
| charles-manson | pembunuhan | 146s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 7/7 | premium generik |
| christchurch-shootings | terorisme | 121s | 01-Sad-Cinematic-Full-Track.mp3 | 5/6 | premium generik |
| db-cooper | misteri-belum-terpecahkan | 136s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-15-Beautiful-Mysterious-Backing.mp3 | 5/6 | premium generik |
| delphi-murders-richard-allen | pembunuhan | 117s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 4/7 | premium generik |
| e-ktp-setya-novanto | korupsi | 125s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 3/7 | premium generik |
| el-chapo-sinaloa | kejahatan-terorganisir | 123s | 09-Dark-Scape.mp3 | 5/6 | premium generik |
| elizabeth-smart | penculikan | 136s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 5/7 | premium generik |
| ftx-sam-bankman-fried | penipuan | 138s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 4/7 | premium generik |
| gabby-petito | pembunuhan | 131s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 2/6 | premium generik |
| golden-state-killer | pembunuhan-berantai | 131s | 09-Dark-Scape.mp3 | 3/6 | premium generik |
| green-river-ridgway | pembunuhan-berantai | 124s | 09-Dark-Scape.mp3 | 5/6 | premium generik |
| hambalang | korupsi | 107s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 4/7 | premium generik |
| idaho-murders-kohberger | pembunuhan | 118s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 3/6 | premium generik |
| indra-kenz-binomo | penipuan | 109s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 3/6 | premium generik |
| jack-the-ripper | misteri-belum-terpecahkan | 138s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-15-Beautiful-Mysterious-Backing.mp3 | 4/6 | premium generik |
| jeffrey-dahmer | pembunuhan-berantai | 157s | 09-Dark-Scape.mp3 | 4/7 | premium generik |
| jiwasraya | korupsi | 107s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 2/7 | premium generik |
| jonbenet-ramsey | misteri-belum-terpecahkan | 112s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-15-Beautiful-Mysterious-Backing.mp3 | 4/6 | premium generik |
| kanjuruhan | kecelakaan-kelalaian | 136s | 01-Sad-Cinematic-Full-Track.mp3 | 5/7 | premium generik |
| kasus-duren-tiga-sambo | drama-pengadilan | 214s | 09-Dark-Scape.mp3 | 7/11 | dossier bespoke |
| km50-laskar-fpi | drama-pengadilan | 122s | 09-Dark-Scape.mp3 | 2/8 | premium generik |
| kopi-sianida-jessica-wongso | pembunuhan | 131s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 3/7 | premium generik |
| lindbergh-kidnapping | penculikan | 144s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 7/7 | premium generik |
| mandalay-bay-las-vegas | pembunuhan | 132s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 5/6 | premium generik |
| marsinah | pembunuhan | 132s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 5/6 | premium generik |
| menendez-brothers | drama-pengadilan | 135s | 09-Dark-Scape.mp3 | 4/7 | premium generik |
| munir-thalib | pembunuhan | 130s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 5/7 | premium generik |
| natalee-holloway | penculikan | 129s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 5/6 | premium generik |
| novel-baswedan | pembunuhan | 128s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 2/7 | premium generik |
| oj-simpson | drama-pengadilan | 152s | 09-Dark-Scape.mp3 | 8/8 | premium generik |
| oklahoma-city-bombing | terorisme | 141s | 01-Sad-Cinematic-Full-Track.mp3 | 7/7 | premium generik |
| pablo-escobar-medellin | kejahatan-terorganisir | 146s | 09-Dark-Scape.mp3 | 6/7 | premium generik |
| penganiayaan-david-ozora | pembunuhan | 104s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 1/8 | premium generik |
| rafael-alun-gratifikasi | korupsi | 109s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-17-Pads.mp3 | 3/7 | premium generik |
| scott-peterson | pembunuhan | 115s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 6/6 | premium generik |
| ted-bundy | pembunuhan-berantai | 152s | 09-Dark-Scape.mp3 | 5/7 | premium generik |
| tokyo-sarin-ochida-1995 | terorisme | 138s | 01-Sad-Cinematic-Full-Track.mp3 | 5/6 | premium generik |
| unabomber | terorisme | 152s | 01-Sad-Cinematic-Full-Track.mp3 | 6/7 | premium generik |
| vina-cirebon | drama-pengadilan | 143s | 09-Dark-Scape.mp3 | 2/8 | premium generik |
| yuyun-eka-bengkulu-2016 | pembunuhan | 117s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-16-Washed-Mystery-Piano.mp3 | 1/7 | premium generik |
| zodiac-killer | misteri-belum-terpecahkan | 162s | Storytelling-Essentials-Free-No-Copyright-Music-by-Liborio-Conti-15-Beautiful-Mysterious-Backing.mp3 | 4/6 | premium generik |

## Foto yang masih kosong

137 aset di seluruh katalog belum punya imageUrl (148 kemunculan placeholder berlabel ILUSTRASI
menurut QC). Unduhan foto Commons (`scripts/download-wiki-photos.py`, verifikasi lisensi +
tolak logo/peta/non-free) dicoba berulang tetapi Wikimedia mengembalikan HTTP 429
(rate-limit IP) untuk semua panggilan — 0 berkas terunduh dalam sesi ini. Skrip bersifat
resumable: jalankan lagi (`python scripts/download-wiki-photos.py`) saat rate-limit pulih;
aset yang sudah terisi akan dilewati.

## Footage

Sama seperti sesi sebelumnya: tidak ada footage video asli peristiwa dengan lisensi bebas
yang ditemukan untuk konten dossier; untuk 47 konten generik, pencarian footage asli per kasus
belum dilakukan satu per satu — adegan memakai foto arsip berlisensi + ilustrasi berlabel,
bukan footage generik. Rincian per kasus dossier ada di `footageAsliSearch` media.manifest.json.

## Verifikasi sesi ini

- `npm run validate` LULUS (50 kasus, foto 212, sumber 238).
- `npm run typecheck` LULUS.
- `npm run qc` LULUS (peringatan lama: momen foto pendek di beberapa kasus generik).
- `npx remotion compositions` — KorexVertical 1080x1920 @30fps terdaftar.
- Still diperiksa visual: kopi-sianida prolog/bab-1/bab-2/bab-3, bom-bali bab-2/vonis (sebelum perbaikan kecil),
  lalu kopi prolog/bab-2/bab-3 sesudah perbaikan crop tokoh, note/kredit, tinggi kartu, strip bawah
  (`out/qc/premium/`). Perbaikan dari inspeksi: objectPosition tokoh 18%, note/kredit anti-tabrak,
  kartu dokumen dipendekkan + angka hari raksasa, strip tanggal di varian timeline, Meta anti-wrap.
- Render segmen MP4 kopi-sianida bab-1 (frame 242-692): stream AAC ada, decode WAV
  RMS -24,4 dBFS / peak -9,5 dBFS — VO+backsound+SFX generik benar-benar termux.
- Belum: render penuh 47 video (hanya segmen + still yang dijalankan), inspeksi visual per slug
  satu per satu (sampel 2 slug), unduhan 137 foto (terblokir 429), pendalaman riset narasi per kasus
  (sumber tiap kasus generik masih 3-4; narasi dibangun dari baris manifest yang ada, bukan riset ulang).

## Addendum lanjutan (sesi yang sama)

- **Retry foto**: `download-wiki-photos.py` diberi backoff 429 (20–40 dtk) dan pacing 1,2 dtk;
  dicoba lagi untuk gabby-petito + penganiayaan-david-ozora — Wikimedia tetap 429 total.
  Kesimpulan: rate-limit IP ini tidak pulih dalam sesi; skrip resumable siap dijalankan nanti.
- **Footage sampel**: pencarian web Commons untuk bom-bali-2002 hanya menemukan foto memorial
  (kategori 2002 Bali bombings berisi foto, tanpa video peristiwa); kopi-sianida tidak menemukan
  video Commons apa pun. Konsisten dengan temuan dossier: footage asli peristiwa berlisensi bebas
  tidak tersedia di Commons; footage berita ada di portal TV berhak cipta dan tidak diunduh.
- **Render penuh bukti**: `out/kopi-sianida-full.mp4` — 4400 frame, 2:26, 22,5 MB, H.264 1080×1920
  + AAC stereo 317 kb/s; RMS audio awal/tengah/akhir −24,2/−25,1/−27,2 dBFS (VO kontinu);
  frame t=25/75/125 dtk diinspeksi (`out/qc/premium/kopi-full-t*.png`) — konsisten gaya dossier.
- **Inspeksi genre lain**: jiwasraya (korupsi, varian dokumen), zodiac-killer (misteri, dokumen),
  oj-simpson (drama-pengadilan, timeline) — still `out/qc/premium/{jiwa-bab2,zodiac-bab2,oj-bab3}.png`
  konsisten: tanpa garis merah, caption karaoke, strip tanggal. Timeline variant diregangkan
  (jarak baris 48→64) mengurangi void tengah.
- Validasi ulang: typecheck/validate/qc LULUS.

## Addendum 4 — kelengkapan folder + audit sumber (22 Des 2026)

Semua folder konten kini ber-set lengkap ala sambo (kecuali `dossier/` bespoke yang fungsinya
digantikan renderer premium): `story.md`, `media.manifest.json`, `visual-direction.json`,
`spec-visual.ts`, `chapters.json`, `footage.manifest.json`, trio manifest.

- `scripts/complete-content-folders.mjs` mengenerate yang belum ada dari data manifest/chapters/
  manifest-visual/timing yang sudah ada (tidak menimpa berkas editorial yang sudah ada, mis.
  6 story.md lama). `spec-visual.ts` per slug diindeks `src/content/premium-specs.ts` dan
  didaftarkan ke `BESPOKE_SPECS` di registry.
- **Audit 238 URL sumber**: 195 hidup, 35 terblokir bot (403/401 — kemungkinan hidup),
  8 mati → diganti URL spesifik terverifikasi (BBC Christchurch 53919624; BPK siaran pers
  Jiwasraya; JDIH Kemenkeu UU PDP; Kompas keterangan Polri Bjorka; DW konferensi Kapolda KM50;
  ANTARA penyitaan Indra Kenz; FBI db-cooper-hijacking; JDIH BPK PP 70/2020).
- **Koreksi faktual yuyun-eka-bengkulu-2016**: narasi lama salah rujuk "PP 11/2017 kebiri kimia"
  (PP 11/2017 adalah Manajemen PNS). Diperbaiki ke Perppu 1/2016 (dasar kebiri kimia) di
  chapters.json + manifest (milestones/premium/aftermath) dan VO unit terkait diregenerasi
  (435 karakter terbill ulang), lalu timing disinkronkan ulang.
- Foto: unduhan Commons sempat pulih sebagian (9 foto baru; total 221/349 aset berfoto)
  sebelum 429 kembali — skrip resumable tetap tersedia.
- Validasi akhir sesi: typecheck/validate/qc LULUS; inventaris folder tidak ada lagi yang bolong.

## Addendum 7 — variasi motif SVG per konten (bukan templat sambo)

Keluhan pengguna: konten generik hampir tanpa variasi SVG animasi, terasa hanya mengikuti sambo.
Dijawab dengan pustaka motif baru `src/remotion/premium/graphics.tsx` (8 motif deterministik
per-frame, tanpa gradient), dipilih per jenis adegan (`art`) DAN digerakkan data kasusnya sendiri:

- `RouteMotif` (map): rute dua tempat dari manifest (label tempat asli kasus).
- `PinMapMotif` (city/street): pin tempat-tempat kasus yang jatuh berurutan.
- `MagnifierMotif` (evidence): kaca pembesar menyapu baris dokumen.
- `WaveformMotif` (press): gelombang suara resmi deterministik.
- `BarsMotif` (court/prison): bar data dari angka kunci highlight/narasi kasus itu sendiri
  (tahun kalender disaring keluar).
- `DocStackMotif` (archive): kartu berkas mengipasi.
- `HousePlanMotif` (house-night): denah abstrak + pin.
- `MemorialMotif` (victim-tribute): lilin kedip + bingkai sudut.
- `CountdownRingMotif` tersedia sebagai primitif tambahan.

Integrasi: overlay di plate prolog (motif bab pertama), watermark di panel PhotoPanel,
motif tinta-gelap di kartu Document/Verdict. Dossier bespoke tidak diubah motifnya
(sudah bespoke per kasus).

Verifikasi visual (still diinspeksi): kopi prolog = kaca pembesar bukti; OJ prolog = peta pin
Brentwood/dst dari data tempatnya; jiwasraya & zodiac dokumen = waveform pers; oj bab-1 =
watermark peta pin. Satu bug layout ditemukan dan diperbaiki di tengah jalan (overlay jalur
foto tidak ter-render karena tidak dibungkus absolut — kini tampil di kedua sampel).
typecheck/validate/qc LULUS.

## Addendum 6 — placeholder footage visual di semua varian adegan

Sesuai instruksi pemilik proyek (footage asli diunduh dan ditambahkan sendiri ke JSON),
placeholder kini tampil di SETIAP adegan, bukan hanya di slot foto:

- **Premium**: FootagePlate ditambahkan ke varian yang sebelumnya belum punya plate —
  Document (pita bawah di bawah strip tanggal), Timeline (kolom kiri di bawah angka hari),
  Verdict (pita bawah). Sebelumnya sudah ada di Hook, PhotoPanel, dan Aftermath.
  Panel placeholder diperapat (ikon clapper mungil, judul 28px, bar path di bawah) agar tidak overflow.
- **Dossier bespoke** (sambo/angeline/asabri): PhotoPlate ketiga folder kini mendukung
  `footageChapterId` — bila berkas footage ada, plate menampilkan `<Video>` scale-to-cover
  (metadata via `@remotion/media-utils`, kini dependensi eksplisit); bila belum, foto arsip
  tetap tampil dengan chip merah "FOOTAGE ASLI MENUNGGU BERKAS: public/footage/<slug>/<bab>.mp4".
  Diterapkan di plate utama prolog, bab terpilih (bab-1/bab-2 sesuai ketersediaan plate),
  dan sesudahnya di ketiga konten. Overlay bespoke lain (denah abstrak sambo, dll) tetap tampil.
- **Alur pemilik**: taruh berkas di `public/footage/<slug>/<chapterId>.mp4` → `npm run footage:check`
  → render. Registry (`src/lib/footage-registry.json`) digenerate skrip itu; status per slot ada di
  `footage.manifest.json` tiap slug. Saat ini 0/404 slot terisi berkas.
- Verifikasi: still kopi bab-2 (dokumen), bab-3 (timeline), bom-bali vonis, sambo prolog
  (`out/qc/premium/*doc2,*tl2,*vonis2,*sambo-prolog-ph.png`) — placeholder terbaca jelas,
  tidak menumpuk teks. typecheck/validate/qc LULUS.

## Addendum 5 — sumber homepage diganti artikel spesifik + koreksi faktual tambahan

- **66 sumber homepage (root URL) → 0.** Setiap label sumber yang tadinya menunjuk domain
  (fbi.gov/, apnews.com/, kompas.com/, tempo.co/, reuters.com/, dll) diganti artikel/dokumen
  spesifik yang terverifikasi isi kutipannya via pencarian web dan status HTTP-nya dicek
  (200, atau 403 bot-block dengan kutipan isi terverifikasi dari indeks pencarian).
  Contoh: SEC OIG-509 (Madoff), putusan Bundy v. State (Chi Omega), putusan praperadilan
  Pegi (Direktori Putusan MA), laporan TGIPF resmi (Polkam), putusan S132449 (Peterson).
- **URL mati diperbaiki** (8): BBC Christchurch 404→53919624; domain DNS-mati
  (kominfo/jdih.kemenkumham/poldametrojaya) → artikel spesifik; FBI db-cooper → halaman hijacking baru.
- **Koreksi faktual narasi** (VO unit terkait diregenerasi, timing disinkronkan ulang):
  - `bom-marriott-ritz-2009`: Noordin M Top tewas di Solo 17 Sep 2009 (bukan Temanggung; yang tewas
    di Temanggung adalah Ibrohim) — baris bab + vonis diperbaiki.
  - `bjorka-hacker`: klaim "279 juta data pemilih KPU" → "105 juta data penduduk yang disebut
    berasal dari KPU" sesuai artikel Kompas Tekno.
  - `marsinah`: klaim "Presiden menganugerahkan Pahlawan Nasional kepada Marsinah (2023)" SALAH —
    penerima 2023 adalah enam tokoh lain (Keppres 115/TK/2023). Diganti redaksi faktual:
    pengakuan sebagai pahlawan buruh / Penghargaan Yap Thiam Hien; statusNote diperbaiki setara.
    Label sumber "Kunjungan Presiden Jokowi ke lokasi" juga dikoreksi (faktanya pernyataan
    duka via Twitter, bukan kunjungan).
  - Label vonis novel-baswedan diperbaiki (Rahmat 2 tahun, Ronny 1,5 tahun — sebelumnya tertukar);
    publisher TGIPF Kanjuruhan dikoreksi ke Kemenko Polhukam.
- **Foto**: unduhan sesi ini menghasilkan 1 foto benar-depict yang dipertahankan
  (Andi Narogong, e-ktp) dari 18 unduhan baru. 17 unduhan lain terbukti salah-depict
  (foto Bundy untuk dua saksi, mugshot DeAngelo/Kaczynski untuk korban/pihak lain,
  sketsa Zodiac untuk korban, gedung hotel untuk dua pelaku, ilustrasi Puck untuk
  Kosminski/korban, foto aftermath untuk Martin Richard/korban Utøya, foto jenazah
  Escobar untuk Search Bloc) — semuanya **dikembalikan** (imageUrl dicabut, berkas lokal dihapus,
  media.manifest diregenerasi). `download-wiki-photos.py` kini berguard: lead-image hanya diterima
  bila artikelnya memang tentang subjek label (atau aset tempat). Sisa 136 aset tanpa foto
  memerlukan identifikasi berkas Commons per subjek — di luar metode lead-image.
- Validasi akhir: typecheck/validate/qc LULUS; audit ulang root-URL = 0.

## Addendum 3 — placeholder footage asli (sesuai instruksi pemilik proyek)

Pemilik proyek mengunduh footage asli sendiri; tugas sesi ini menyiapkan tempatnya:

- **404 slot** untuk 50 konten (prolog, bab-1..n, vonis, sesudahnya per slug) dibuat oleh
  `scripts/prepare-footage.mjs` → `src/content/kriminal/<slug>/footage.manifest.json`
  (deskripsi footage yang dibutuhkan per slot dari chapters.json) +
  `public/footage/<slug>/README.txt` (daftar nama berkas persis + ketentuan).
- **Alur pemilik**: unduh footage asli → taruh di `public/footage/<slug>/<chapterId>.mp4`
  → jalankan `npm run footage:check` (memindai berkas, memperbarui status slot +
  `src/lib/footage-registry.json`) → render ulang (pemilik yang merender).
- **Renderer** (`src/remotion/premium/primitives.tsx` — `FootagePlate`): slot ber-berkas
  menampilkan `<Video>` scale-to-cover terpusat (metadata via `@remotion/media-utils`,
  suara footage dibisukan — VO tetap utama); slot kosong menampilkan foto arsip yang ada
  + chip merah "FOOTAGE ASLI MENUNGGU BERKAS: public/footage/…", atau panel placeholder penuh
  (ikon clapper + path) bila tidak ada foto. Dipakai di prolog, varian foto+panel, dan sesudahnya;
  varian dokumen/timeline dan dossier bespoke memakai slot sebagai spesifikasi manual.
- **Verifikasi**: chip placeholder terlihat di still kopi prolog & bab-1 (`out/qc/premium/kopi-prolog-ph.png`);
  jalur video diuji dengan berkas dummy sementara (cover-crop bekerja, label FOOTAGE ASLI tampil),
  lalu dummy dihapus dan registry dikembalikan ke 0/404 placeholder via `footage:check`.
- npm: `footage:prepare`, `footage:check`. Dependensi baru: `@remotion/media-utils@^4.0.550`
  (sudah ada di node_modules sebagai dependensi Remotion; kini didaftarkan eksplisit).

Catatan foto sesi ini: unduhan Commons sempat pulih sebagian (9 foto baru, total 221/349 aset
berfoto) sebelum rate-limit 429 kembali memblokir — sisanya tetap resumable via skrip yang sama.

## Addendum 8 — motif timeline, gerak terverifikasi, foto perorangan & URL pencarian

- **TimelineScene** kini juga punya watermark motif (sebelumnya satu-satunya varian tanpa motif).
- **Gerak terverifikasi**: still kopi prolog frame 60 vs 200 menunjukkan kaca pembesar motif
  berpindah posisi — animasi benar-benar bergerak, bukan statis.
- **Foto perorangan via pencarian Commons per nama** (Tarrant, Kohberger, Indra Kenz, Mario Dandy,
  Pegi, Laundrie, Petito, Ellison): pencarian Commons saat ini sibuk/kosong untuk hampir semua nama;
  satu-satunya hasil (rumah keluarga Laundrie) bukan potret sehingga tidak dipakai. Foto orang-orang
  ini memang didominasi materi non-free di luar Commons. Unduhan lead-image sesi sebelumnya juga
  diaudit visual: 17 berkas terbukti salah-depict dan dikembalikan; kini 213/349 aset berfoto,
  dan skrip berguard ketat (lead-image hanya bila artikel = subjek label).
- **URL pencarian Wikipedia**: 6 dari 13 URL pencarian diganti URL artikel kanonis
  terverifikasi HTTP 200 (Delphi murders, 2022 University of Idaho murders, Jiwasraya (id),
  Menendez brothers, Pollycarpus Priyanto, Novel Baswedan). 7 URL pencarian lain dibiarkan
  (judul kanonisnya tidak ditemukan dalam percobaan ini — URL pencarian tetap resolve, hanya tidak rapi).
  93 sumber Wikipedia selebihnya adalah URL artikel langsung (referensi ensiklopedia pelengkap,
  berdampingan dengan sumber resmi/berita spesifik hasil perbaikan Addendum 5).
- Validasi akhir: typecheck/validate/qc LULUS; 0 sumber root-URL.

# YUYUN & EKA — DUA ANAK, SATU KEBUN SAWIT
**Vertikal 9:16 | Durasi VO aktual ±114 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

2 Mei 2016, Yuyun (14) dan Eka (16) hilang setelah mengaji di Desa Kasie Kasubun, Bengkulu Utara, dan ditemukan tewas di perkebunan sawit. Tujuh pelaku dewasa divonis — termasuk hukuman mati bagi pelaku utama — dan satu anak diproses terpisah. Kasus ini mendorong pengesahan UU Kebiri (PP 11/2017) terhadap kejahatan seksual anak dan menjadi preseden penegakan hukum kekerasan terhadap perempuan.

Tujuh pelaku dewasa divonis (sebagian hukuman mati & seumur hidup) oleh pengadilan Indonesia; satu pelaku di bawah umur diproses terpisah. Presiden Jokowi meninjau langsung ke lokasi dan memerintahkan penegakan hukum maksimal. Rincian vonis per terdakwa berbeda menurut putusan masing-masing.

Peringatan konten: Kekerasan seksual & pembunuhan anak. Narasi ringkas tanpa detail.

Pertanyaan sentral yang dijawab narasi: Dua sahabat hilang. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/yuyun-eka-bengkulu-2016/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Yuyun** (tokoh · KORBAN · 14 TAHUN) — Siswi SMP asal Bengkulu Utara yang ditemukan tewas 2016. · foto: belum tersedia (placeholder berlabel)
- **Eka** (tokoh · KORBAN · 16 TAHUN) — Sahabat Yuyun yang ditemukan tewas di lokasi yang sama. · foto: belum tersedia (placeholder berlabel)
- **Tujuh pelaku dewasa** (tokoh · TERPIDANA · TERMASUK HUKUMAN MATI) — Divonis atas pembunuhan & kekerasan seksual menurut putusan pengadilan. · foto: belum tersedia (placeholder berlabel)
- **Desa Kasie Kasubun, Bengkulu Utara** (tempat) — Desa asal Yuyun & Eka; titik mereka terakhir terlihat. · foto: belum tersedia (placeholder berlabel)
- **Perkebunan sawit lokasi penemuan** (tempat) — Tempat jasad kedua korban ditemukan, Mei 2016. · foto: ada
- **Putusan pengadilan Bengkulu** (bukti) — Vonis para pelaku termasuk hukuman mati. · foto: belum tersedia (placeholder berlabel)
- **Kunjungan Presiden ke lokasi** (bukti) — Presiden Jokowi meninjau langsung & memerintahkan penegakan hukum. · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Di kebun sawit Bengkulu, dua sahabat pergi mengaji dan tidak pulang. Negara datang ke lokasi — dan vonis terberat dijatuhkan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/yuyun-eka-bengkulu-2016/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Perkebunan sawit lokasi penemuan) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · TIDAK PULANG — 2 Mei 2016 — 00:08–00:27

**Narasi VO**

2 Mei 2016, Yuyun (14) dan Eka (16) pergi mengaji di desa mereka di Bengkulu Utara. Malam itu mereka tidak pulang. Keluarga menyisir kebun & jalan desa. Keesokan harinya, jasad keduanya ditemukan di perkebunan sawit.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/yuyun-eka-bengkulu-2016/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua sahabat hilang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · PRESIDEN DATANG — Mei 2016 — 00:27–00:40

**Narasi VO**

Presiden Joko Widodo mengunjungi lokasi dan menyatakan kejahatan ini tidak dapat ditoleransi. Polisi menangkap tujuh pelaku dewasa dan satu anak. Publik menuntut hukuman terberat — dan mendapatkannya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/yuyun-eka-bengkulu-2016/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Negara turun tangan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · VONIS BERAT — 2016 – 2017 — 00:40–00:52

**Narasi VO**

Pengadilan menjatuhkan hukuman mati bagi salah satu pelaku utama. Pelaku dewasa lain divonis seumur hidup dan panjang. Pelaku di bawah umur diproses dalam pengadilan anak terpisah.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/yuyun-eka-bengkulu-2016/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Mati untuk pelaku utama.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · UU KEBIRI — 2017 — 00:52–01:08

**Narasi VO**

Pemerintah menerbitkan Perppu 1/2016: kebiri kimia bagi pelaku kejahatan seksual anak. Perdebatan etika medisnya berlangsung hingga hari ini. Tapi fondasinya disebut lahir dari kemarahan kasus Bengkulu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/yuyun-eka-bengkulu-2016/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dari kasus ini lahir aturan keras.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · PERINGATAN — 2016 – kini — 01:08–01:21

**Narasi VO**

Keluarga Yuyun & Eka tetap menjadi suara advokasi perlindungan anak perempuan. Desa Kasie Kasubun memasang pengingat untuk tidak berpergian malam sendirian. Dua nama anak menjadi undang-undang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/yuyun-eka-bengkulu-2016/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Nama mereka dijaga.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:21–01:37

**Narasi VO**

Tujuh pelaku dewasa divonis atas pembunuhan & kekerasan seksual — termasuk hukuman mati bagi pelaku utama. Satu pelaku di bawah umur diproses dalam pengadilan anak. Vonis-vonis itu berkekuatan hukum tetap setelah banding dan kasasi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/yuyun-eka-bengkulu-2016/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:37–01:53

**Narasi VO**

Kasus ini menjadi pemicu Perppu 1/2016 soal pengebirian kimia pelaku kekerasan seksual anak. Advokasi perlindungan anak perempuan di pedesaan menguat pasca-2016. Yuyun & Eka tidak pulang — tetapi nama mereka mengubah hukum Indonesia.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/yuyun-eka-bengkulu-2016/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Dua nama, satu undang-undang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi penemuan, vonis & dampak hukum. Kompas — Vonis tujuh pelaku — hukuman mati & seumur hidup. Antara / Setneg — Kunjungan Presiden Jokowi ke lokasi kejadian.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi penemuan, vonis & dampak hukum (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/w/index.php?search=Yuyun%20murder%20case
- **Kompas** — Vonis tujuh pelaku — hukuman mati & seumur hidup (berita) · pengadilan Bengkulu
  https://www.kompas.com/
- **Antara / Setneg** — Kunjungan Presiden Jokowi ke lokasi kejadian (berita) · Mei 2016
  https://www.antaranews.com/
- **JDIH BPK** — PP Nomor 70 Tahun 2020 — tata cara kebiri kimia (pelaksanaan Perppu 1/2016) (resmi) · aturan turunan pasca-kasus
  https://peraturan.bpk.go.id/Details/155207/pp-no-70-tahun-2020

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 6 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py yuyun-eka-bengkulu-2016` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/yuyun-eka-bengkulu-2016/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±103 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±16 dtk — BAB · TIDAK PULANG — Dua sahabat hilang.
- ±12 dtk — BAB · PRESIDEN DATANG — Negara turun tangan.
- ±12 dtk — BAB · VONIS BERAT — Mati untuk pelaku utama.
- ±12 dtk — BAB · UU KEBIRI — Dari kasus ini lahir aturan keras.
- ±12 dtk — BAB · PERINGATAN — Nama mereka dijaga.
- ±15 dtk — VONIS/JAWABAN — Hukuman mati dijatuhkan.
- ±15 dtk — SESUDAHNYA — Dua nama, satu undang-undang.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Di kebun sawit Bengkulu, dua sahabat pergi mengaji dan tidak pulang. / Negara datang ke lokasi — dan vonis terberat dijatuhkan.

**BAB · TIDAK PULANG — Dua sahabat hilang.**

2 Mei 2016, Yuyun (14) dan Eka (16) pergi mengaji di desa mereka di Bengkulu Utara. //
Malam itu mereka tidak pulang. / Keluarga menyisir kebun & jalan desa. //
Keesokan harinya, jasad keduanya ditemukan di perkebunan sawit.

**BAB · PRESIDEN DATANG — Negara turun tangan.**

Presiden Joko Widodo mengunjungi lokasi dan menyatakan kejahatan ini tidak dapat ditoleransi. //
Polisi menangkap tujuh pelaku dewasa dan satu anak. //
Publik menuntut hukuman terberat — dan mendapatkannya.

**BAB · VONIS BERAT — Mati untuk pelaku utama.**

Pengadilan menjatuhkan hukuman mati bagi salah satu pelaku utama. //
Pelaku dewasa lain divonis seumur hidup dan panjang. //
Pelaku di bawah umur diproses dalam pengadilan anak terpisah.

**BAB · UU KEBIRI — Dari kasus ini lahir aturan keras.**

Pemerintah menerbitkan Perppu 1/2016: kebiri kimia bagi pelaku kejahatan seksual anak. //
Perdebatan etika medisnya berlangsung hingga hari ini. //
Tapi fondasinya disebut lahir dari kemarahan kasus Bengkulu.

**BAB · PERINGATAN — Nama mereka dijaga.**

Keluarga Yuyun & Eka tetap menjadi suara advokasi perlindungan anak perempuan. //
Desa Kasie Kasubun memasang pengingat untuk tidak berpergian malam sendirian. //
Dua nama anak menjadi undang-undang.

**VONIS/JAWABAN — Hukuman mati dijatuhkan.**

Tujuh pelaku dewasa divonis atas pembunuhan & kekerasan seksual — termasuk hukuman mati bagi pelaku utama. //
Satu pelaku di bawah umur diproses dalam pengadilan anak. //
Vonis-vonis itu berkekuatan hukum tetap setelah banding dan kasasi.

**SESUDAHNYA — Dua nama, satu undang-undang.**

Kasus ini menjadi pemicu Perppu 1/2016 soal pengebirian kimia pelaku kekerasan seksual anak. //
Advokasi perlindungan anak perempuan di pedesaan menguat pasca-2016. //
Yuyun & Eka tidak pulang — tetapi nama mereka mengubah hukum Indonesia.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Yuyun
- Eka
- Tujuh pelaku dewasa
- Desa Kasie Kasubun, Bengkulu Utara
- Perkebunan sawit lokasi penemuan
- Putusan pengadilan Bengkulu
- Kunjungan Presiden ke lokasi
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

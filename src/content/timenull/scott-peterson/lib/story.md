# SCOTT PETERSON — LACI YANG TAK PERNAH PULANG
**Vertikal 9:16 | Durasi VO aktual ±115 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Laci Peterson, 27 tahun hamil delapan bulan, dinyatakan hilang 24 Desember 2002 dari rumahnya di Modesto, California. Jasad Laci dan janinnya Conner ditemukan di Teluk San Francisco pada April 2003 — perairan yang sama tempat suami Scott mengaku memancing saat Laci hilang. Scott divonis mati 2004; hukuman matinya dibatalkan MA California (2020) dan diganti seumur hidup. Vonis bersalahnya tetap.

Scott Peterson divonis mati 2004 atas pembunuhan Laci & Conner. Mahkamah Agung California membatalkan hukuman mati 2020 (tetapi menguatkan vonis bersalahnya), menjatuhkan seumur hidup tanpa parole (2021). Upaya habeas terkait juri berlanjut; hingga kini vonis bersalah tetap inkrah. Tidak ada penangkapan pelaku alternatif yang didakwa.

Peringatan konten: Pembunuhan ibu hamil. Dinarasikan tanpa detail pencarian jasad.

Pertanyaan sentral yang dijawab narasi: Laci tidak pulang. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/scott-peterson/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Scott Peterson** (tokoh · TERPIDANA · SEUMUR HIDUP TANPA PAROLE) — Suami Laci; divonis mati 2004, resentenced seumur hidup 2021. · foto: ada
- **Laci Peterson** (tokoh · KORBAN · 27 TAHUN) — Istri Scott yang hamil 8 bulan saat hilang & dibunuh. · foto: ada
- **Modesto, California** (tempat) — Rumah & kota tempat Laci dinyatakan hilang 24 Des 2002. · foto: ada
- **San Francisco Bay** (tempat) — Perairan tempat jasad Laci & Conner ditemukan April 2003. · foto: ada
- **Semen jangkar buatan sendiri** (bukti) — Bukti bahwa Scott membuat semen jangkar sebelum Laci hilang menurut dakwaan. · foto: ada
- **Perselingkuhan Amber Frey** (bukti) — Rekaman & kesaksian yang menjadi pusat sidang 2004. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:13

**Narasi VO**

Pagi Natal 2002, Laci Peterson (27, hamil 8 bulan) dinyatakan hilang dari Modesto. Suaminya mengaku memancing. Empat bulan kemudian, laut mengembalikan mereka.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/scott-peterson/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Modesto, California) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · NATAL ITU — 24 Desember 2002 — 00:13–00:31

**Narasi VO**

24 Desember 2002, Scott Peterson melapor istrinya Laci (27, hamil 8 bulan) hilang dari rumah mereka di Modesto. Ia mengaku pagi itu memancing di Berkeley Marina. Pencarian nasional dimulai — dengan suami sebagai juru bicaranya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/scott-peterson/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Laci tidak pulang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · TELUK — April 2003 — 00:31–00:48

**Narasi VO**

April 2003 jasad janin laki-laki terdampar di Richmond Point Isabel; jasad Laci ditemukan tak jauh. Lokasi itu berjarak bermil dari tempat Scott mengaku memancing pada hari Laci hilang. Penyidik menutup kemungkinan ‘orang asing’ dalam hipotesis mereka.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/scott-peterson/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Laut mengembalikan mereka.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · VONIS MATI — 2004 — 00:48–01:03

**Narasi VO**

Sidang dipindah ke Redwood City. Amber Frey — kekasih gelap Scott — bersaksi dan merekam panggilan teleponnya. November 2004 Scott divonis mati atas pembunuhan Laci & Conner. Ia dibawa ke death row San Quentin.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/scott-peterson/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Redwood City menjatuhkan mati.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · MATI DIBATALKAN — 2020 – 2021 — 01:03–01:19

**Narasi VO**

2020 Mahkamah Agung California membatalkan hukuman mati karena pemilihan juri — tetapi menguatkan vonis bersalah. 2021 Scott di-resentence seumur hidup tanpa parole. Ia tetap terpidana pembunuhan Laci & Conner.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/scott-peterson/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Hidup seumur tetap.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. PUTUSAN —  — 01:19–01:38

**Narasi VO**

Scott Peterson divonis membunuh Laci Peterson dan janin Conner (2004). Hukuman matinya dibatalkan Mahkamah Agung California (2020); ia di-resentence seumur hidup tanpa parole (2021). Vonis bersalahnya tidak berubah di pengadilan mana pun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/scott-peterson/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 07. SESUDAHNYA —  — 01:38–01:55

**Narasi VO**

Keluarga Peterson (orang tua Laci) mendirikan advokasi korban dan tetap menuntut keadilan penuh. Teluk San Francisco tetap menjadi lokasi ziarah bisu keluarga dan media. Kasus ini menjadi studi persidangan media besar era 2000-an di televisi kabel AS.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/scott-peterson/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Conner & Laci.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 08. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi hilang, vonis mati & resentencing. Wikipedia — Profil Laci Peterson (korban). California Supreme Court via AP — Pembatalan hukuman mati, vonis bersalah tetap (2020).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi hilang, vonis mati & resentencing (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Scott_Peterson
- **Wikipedia** — Profil Laci Peterson (korban) (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Laci_Peterson
- **California Supreme Court via AP** — Pembatalan hukuman mati, vonis bersalah tetap (2020) (berita) · putusan MA California
  https://apnews.com/
- **BBC News** — Resentencing seumur hidup tanpa parole (2021) (berita) · Redwood City
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 0 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py scott-peterson` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/scott-peterson/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±100 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±10 dtk — PROLOG — Hook
- ±16 dtk — BAB · NATAL ITU — Laci tidak pulang.
- ±16 dtk — BAB · TELUK — Laut mengembalikan mereka.
- ±15 dtk — BAB · VONIS MATI — Redwood City menjatuhkan mati.
- ±13 dtk — BAB · MATI DIBATALKAN — Hidup seumur tetap.
- ±14 dtk — VONIS/JAWABAN — Bersalah tetap. Mati menjadi seumur hidup.
- ±16 dtk — SESUDAHNYA — Conner & Laci.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Pagi Natal 2002, Laci Peterson (27, hamil 8 bulan) dinyatakan hilang dari Modesto. / Suaminya mengaku memancing. / Empat bulan kemudian, laut mengembalikan mereka.

**BAB · NATAL ITU — Laci tidak pulang.**

24 Desember 2002, Scott Peterson melapor istrinya Laci (27, hamil 8 bulan) hilang dari rumah mereka di Modesto. //
Ia mengaku pagi itu memancing di Berkeley Marina. //
Pencarian nasional dimulai — dengan suami sebagai juru bicaranya.

**BAB · TELUK — Laut mengembalikan mereka.**

April 2003 jasad janin laki-laki terdampar di Richmond Point Isabel; jasad Laci ditemukan tak jauh. //
Lokasi itu berjarak bermil dari tempat Scott mengaku memancing pada hari Laci hilang. //
Penyidik menutup kemungkinan ‘orang asing’ dalam hipotesis mereka.

**BAB · VONIS MATI — Redwood City menjatuhkan mati.**

Sidang dipindah ke Redwood City. / Amber Frey — kekasih gelap Scott — bersaksi dan merekam panggilan teleponnya. //
November 2004 Scott divonis mati atas pembunuhan Laci & Conner. //
Ia dibawa ke death row San Quentin.

**BAB · MATI DIBATALKAN — Hidup seumur tetap.**

2020 Mahkamah Agung California membatalkan hukuman mati karena pemilihan juri — tetapi menguatkan vonis bersalah. //
2021 Scott di-resentence seumur hidup tanpa parole. //
Ia tetap terpidana pembunuhan Laci & Conner.

**VONIS/JAWABAN — Bersalah tetap. Mati menjadi seumur hidup.**

Scott Peterson divonis membunuh Laci Peterson dan janin Conner (2004). //
Hukuman matinya dibatalkan Mahkamah Agung California (2020); ia di-resentence seumur hidup tanpa parole (2021). //
Vonis bersalahnya tidak berubah di pengadilan mana pun.

**SESUDAHNYA — Conner & Laci.**

Keluarga Peterson (orang tua Laci) mendirikan advokasi korban dan tetap menuntut keadilan penuh. //
Teluk San Francisco tetap menjadi lokasi ziarah bisu keluarga dan media. //
Kasus ini menjadi studi persidangan media besar era 2000-an di televisi kabel AS.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Scott Peterson
- Laci Peterson
- Modesto, California
- San Francisco Bay
- Semen jangkar buatan sendiri
- Perselingkuhan Amber Frey
- AS
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

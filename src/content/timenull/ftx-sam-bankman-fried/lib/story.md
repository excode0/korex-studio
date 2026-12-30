# FTX — KERAJAAN KRIPTO YANG RUNTUH DALAM SEMINGGU
**Vertikal 9:16 | Durasi VO aktual ±138 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

FTX — bursa kripto yang didirikan Sam Bankman-Fried (SBF) — kolaps pada November 2022 setelah laporan neraca Alameda Research (perusahaan dagangnya) memicu bank run. Kekurangan dana pelanggan ditaksir ~US$8 miliar. SBF ditangkap di Bahama (Des 2022), dinyatakan bersalah tujuh dakwaan penipuan oleh juri Manhattan (Nov 2023), dan divonis 25 tahun (Mar 2024).

Sam Bankman-Fried divonis 25 tahun penjara oleh pengadilan federal Manhattan (28 Mar 2024) setelah dinyatakan bersalah tujuh dakwaan (Nov 2023); banding ditolak pengadilan banding (2025 pemberitaan). Kekurangan FTX saat kolaps ditaksir sekitar US$8 miliar menurut CEO baru John J. Ray III di sidang kepailitan.

Peringatan konten: Penipuan keuangan kripto. Tidak ada kekerasan.

Pertanyaan sentral yang dijawab narasi: Neraca Alameda bocor. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/ftx-sam-bankman-fried/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Sam Bankman-Fried (SBF)** (tokoh · TERPIDANA · 25 TAHUN) — Pendiri FTX & Alameda; divonis 25 tahun (2024). · foto: ada
- **Caroline Ellison** (tokoh · SAKSI KUNCI · MANTAN CEO ALAMEDA) — Mengaku bersalah & bersaksi melawan SBF di sidang 2023. · foto: belum tersedia (placeholder berlabel)
- **John J. Ray III** (tokoh · CEO BARU · PENYELAMAT PAILIT) — Menerima FTX yang bangkrut dan menyebut tata kelolanya terburuk yang pernah ia lihat. · foto: ada
- **Nassau, Bahama** (tempat) — Basis FTX tempat SBF ditangkap Desember 2022. · foto: ada
- **Pengadilan Federal Manhattan** (tempat) — Tempat vonis 25 tahun dibacakan (2024). · foto: belum tersedia (placeholder berlabel)
- **Neraca Alameda (CoinDesk Nov 2022)** (bukti) — Laporan yang memicu keruntuhan kepercayaan FTX. · foto: belum tersedia (placeholder berlabel)
- **Testimoni Ellison soal dana pelanggan** (bukti) — Kesaksian bahwa dana pelanggan dipakai Alameda menurut dakwaan. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:15

**Narasi VO**

Dalam seminggu November 2022, bursa kripto bernilai miliaran dolar itu bangkrut. Uang pelanggan disisipkan ke perusahaan saudara yang berdagang berisiko — dan CEO-nya berusia 30 tahun dihukum 25 tahun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ftx-sam-bankman-fried/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Nassau, Bahama) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: soft impact.

### 02. BAB · LAPORAN ITU — 2 November 2022 — 00:15–00:31

**Narasi VO**

2 November 2022, CoinDesk menerbitkan neraca Alameda Research yang didominasi token FTT buatannya sendiri. Investor & pesaing Binance menarik dana besar-besaran dari FTX. Dalam 10 hari kerajaan kripto itu runtuh.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ftx-sam-bankman-fried/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Neraca Alameda bocor.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 03. BAB · BANGKRUT — 11 November 2022 — 00:31–00:48

**Narasi VO**

11 November 2022 FTX & Alameda mengajukan kebangkrutan Bab 11 di AS. CEO baru John J. Ray III menyebut tata kelola FTX ‘terburuk’ dalam karier penyelamatan puluhan perusahaannya. SBF mundur sebagai CEO hari yang sama.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ftx-sam-bankman-fried/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Bab 11 di Delaware.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 04. BAB · DITANGKAP — 12 Desember 2022 — 00:48–01:05

**Narasi VO**

12 Desember 2022 SBF ditangkap di Nassau, Bahama atas permintaan AS. Ia diekstradisi ke New York dan ditahan tanpa jaminan setelah awalnya dibebaskan bersyarat. Tujuh dakwaan penipuan dibacakan jaksa federal Manhattan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ftx-sam-bankman-fried/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Bahama menyerahkan SBF.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 05. BAB · BERSALAH TUJUH DAKWAAN — November 2023 — 01:05–01:21

**Narasi VO**

November 2023 Caroline Ellison & eksekutif lain bersaksi bahwa dana pelanggan disalurkan ke Alameda. Juri memvonis SBF bersalah atas ketujuh dakwaan. Ia menjadi terpidana penipuan kripto terbesar era modern.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ftx-sam-bankman-fried/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Juri Manhattan memutuskan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 06. BAB · 25 TAHUN — 28 Maret 2024 — 01:21–01:41

**Narasi VO**

28 Maret 2024 hakim menjatuhkan 25 tahun penjara federal kepada Sam Bankman-Fried. Ia mengajukan banding — yang ditolak pengadilan banding (2025 pemberitaan). Kekurangan FTX saat kolaps ditaksir sekitar US$8 miliar menurut Ray III.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ftx-sam-bankman-fried/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Vonis SBF.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:41–02:01

**Narasi VO**

Sam Bankman-Fried dinyatakan bersalah tujuh dakwaan penipuan oleh juri Manhattan (Nov 2023). Ia divonis 25 tahun penjara federal pada 28 Maret 2024. Keruntuhan FTX menyisakan kekurangan dana pelanggan sekitar US$8 miliar menurut CEO baru.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ftx-sam-bankman-fried/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 02:01–02:18

**Narasi VO**

FTX direorganisasi untuk membayar kembali pelanggan dalam proses kepailitan AS. Kongres AS dan Uni Eropa memperketat regulasi bursa kripto pasca-FTX. ‘SBF’ menjadi singkatan budaya untuk janji teknologi yang menipu — pelajaran termahal kripto.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/ftx-sam-bankman-fried/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Rezim kripto baru.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi keruntuhan FTX November 2022. Wikipedia — Profil SBF, sidang & vonis 25 tahun. BBC News — Vonis 25 tahun SBF — pengadilan Manhattan.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi keruntuhan FTX November 2022 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/FTX
- **Wikipedia** — Profil SBF, sidang & vonis 25 tahun (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Sam_Bankman-Fried
- **BBC News** — Vonis 25 tahun SBF — pengadilan Manhattan (berita) · 28 Maret 2024
  https://www.bbc.com/news
- **Reuters** — Kekurangan dana FTX hingga US$8 miliar — laporan Reuters (Nov 2022) (berita) · kesaksian CEO baru
  https://www.reuters.com/technology/ftx-needs-emergency-funding-amid-withdrawal-requests-wsj-2022-11-09

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 3 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py ftx-sam-bankman-fried` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/ftx-sam-bankman-fried/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±114 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±13 dtk — PROLOG — Hook
- ±13 dtk — BAB · LAPORAN ITU — Neraca Alameda bocor.
- ±16 dtk — BAB · BANGKRUT — Bab 11 di Delaware.
- ±14 dtk — BAB · DITANGKAP — Bahama menyerahkan SBF.
- ±13 dtk — BAB · BERSALAH TUJUH DAKWAAN — Juri Manhattan memutuskan.
- ±15 dtk — BAB · 25 TAHUN — Vonis SBF.
- ±15 dtk — VONIS/JAWABAN — SBF: 25 tahun penjara federal.
- ±15 dtk — SESUDAHNYA — Rezim kripto baru.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Dalam seminggu November 2022, bursa kripto bernilai miliaran dolar itu bangkrut. / Uang pelanggan disisipkan ke perusahaan saudara yang berdagang berisiko — dan CEO-nya berusia 30 tahun dihukum 25 tahun.

**BAB · LAPORAN ITU — Neraca Alameda bocor.**

2 November 2022, CoinDesk menerbitkan neraca Alameda Research yang didominasi token FTT buatannya sendiri. //
Investor & pesaing Binance menarik dana besar-besaran dari FTX. //
Dalam 10 hari kerajaan kripto itu runtuh.

**BAB · BANGKRUT — Bab 11 di Delaware.**

11 November 2022 FTX & Alameda mengajukan kebangkrutan Bab 11 di AS. //
CEO baru John J. / Ray III menyebut tata kelola FTX ‘terburuk’ dalam karier penyelamatan puluhan perusahaannya. //
SBF mundur sebagai CEO hari yang sama.

**BAB · DITANGKAP — Bahama menyerahkan SBF.**

12 Desember 2022 SBF ditangkap di Nassau, Bahama atas permintaan AS. //
Ia diekstradisi ke New York dan ditahan tanpa jaminan setelah awalnya dibebaskan bersyarat. //
Tujuh dakwaan penipuan dibacakan jaksa federal Manhattan.

**BAB · BERSALAH TUJUH DAKWAAN — Juri Manhattan memutuskan.**

November 2023 Caroline Ellison & eksekutif lain bersaksi bahwa dana pelanggan disalurkan ke Alameda. //
Juri memvonis SBF bersalah atas ketujuh dakwaan. //
Ia menjadi terpidana penipuan kripto terbesar era modern.

**BAB · 25 TAHUN — Vonis SBF.**

28 Maret 2024 hakim menjatuhkan 25 tahun penjara federal kepada Sam Bankman-Fried. //
Ia mengajukan banding — yang ditolak pengadilan banding (2025 pemberitaan). //
Kekurangan FTX saat kolaps ditaksir sekitar US$8 miliar menurut Ray III.

**VONIS/JAWABAN — SBF: 25 tahun penjara federal.**

Sam Bankman-Fried dinyatakan bersalah tujuh dakwaan penipuan oleh juri Manhattan (Nov 2023). //
Ia divonis 25 tahun penjara federal pada 28 Maret 2024. //
Keruntuhan FTX menyisakan kekurangan dana pelanggan sekitar US$8 miliar menurut CEO baru.

**SESUDAHNYA — Rezim kripto baru.**

FTX direorganisasi untuk membayar kembali pelanggan dalam proses kepailitan AS. //
Kongres AS dan Uni Eropa memperketat regulasi bursa kripto pasca-FTX. //
‘SBF’ menjadi singkatan budaya untuk janji teknologi yang menipu — pelajaran termahal kripto.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Sam Bankman-Fried (SBF)
- Caroline Ellison
- John J. Ray III
- Nassau, Bahama
- Pengadilan Federal Manhattan
- Neraca Alameda (CoinDesk Nov 2022)
- Testimoni Ellison soal dana pelanggan
- AS
- CEO
- FTT
- FTX
- III
- SBF
- US
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

# GREEN RIVER — PEMBUNUH PALING PRODUKTIF SEATTLE
**Vertikal 9:16 | Durasi VO aktual ±124 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Gary Ridgway membunuh perempuan muda — banyak pekerja seks jalanan — di King County, Washington, antara 1982 dan 1998. Ia ditangkap 30 Nov 2001 setelah DNA dari air liur sampel terbukti cocok dengan bukti 1980-an. Dalam plea deal 2003 ia mengaku 71 pembunuhan (dengan menunjukkan lokasi korban) dan divonis 49 seumur hidup berturut-turut.

Gary L. Ridgway mengaku 71 pembunuhan dalam plea deal 2003 (menghindari hukuman mati) dan divonis 48 seumur hidup berturut-turut di Washington, plus 1 di Oregon = 49 seumur hidup. Angka 71 adalah pengakuan Ridgway sendiri; korban terkonfirmasi resmi 49. Ia masih hidup di penjara Washington (hingga pemberitaan terakhir).

Peringatan konten: Pembunuhan pekerja seks berantai. Dinarasikan tanpa detail mutilasi.

Pertanyaan sentral yang dijawab narasi: Korban pertama ditemukan. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/green-river-ridgway/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Gary L. Ridgway** (tokoh · TERPIDANA · 49 SEUMUR HIDUP) — ‘Green River Killer’; mengaku 71 pembunuhan, divonis 49 seumur hidup. · foto: ada
- **49 korban terkonfirmasi** (tokoh · KORBAN RESMI) — Perempuan muda, banyak pekerja seks — jasad ditemukan di King County. · foto: belum tersedia (placeholder berlabel)
- **Green River, King County** (tempat) — Sungai tempat banyak jasad korban ditemukan sejak 1982. · foto: ada
- **King County Jail, Seattle** (tempat) — Tempat Ridgway ditahan pasca-penangkapan 2001. · foto: ada
- **Cocok DNA 2001** (bukti) — Air liur Ridgway cocok dengan bukti TKP 1980-an. · foto: ada
- **Pengakuan lokasi 71 korban** (bukti) — Peta lokasi yang ditunjukkan Ridgway dalam deal 2003. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:11

**Narasi VO**

Sepanjang Sungai Green, jasad-jasad perempuan ditemukan selama bertahun-tahun. Pria yang membunuh mereka bekerja sebagai pengecat truk — dan mengaku 71 kali.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/green-river-ridgway/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Green River, King County) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · SUNGAI ITU — 1982 — 00:11–00:27

**Narasi VO**

1982: jasad perempuan mulai ditemukan di sepanjang Green River, King County. Usianya belasan hingga dua puluhan; banyak yang pekerja seks jalanan. Pasukan polisi khusus ‘Green River Task Force’ dibentuk.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/green-river-ridgway/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Korban pertama ditemukan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · TERUS BERTAMBAH — 1980-an – 1990-an — 00:27–00:43

**Narasi VO**

Pembunuhan berlanjut hingga 1998. Ridgway membunuh dengan modus menjemput korban sebagai pelanggan. Ia adalah warga berkamuflase: pengecat truk Boeing, ayah, suami. Puluhan perempuan hilang dalam masa itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/green-river-ridgway/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Selusin tahun pembunuhan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · DNA BICARA — 30 November 2001 — 00:43–00:57

**Narasi VO**

Pengujian DNA akhirnya mencocokkan air liur Ridgway dengan bukti dari TKP lama. 30 November 2001, ia ditangkap di pabriknya di Renton. Untuk pertama kalinya tersangka Green River punya wajah resmi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/green-river-ridgway/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Ridgway ditangkap.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · MENGAKU 71 KALI — Desember 2003 — 00:57–01:16

**Narasi VO**

Ridgway mengaku 71 pembunuhan dan menunjukkan lokasi-lokasi baru sebagai imbalan bebas hukuman mati. Jaksa menerima 48 seumur hidup di Washington (+1 Oregon) = 49. Korban terkonfirmasi resmi: 49 nama.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/green-river-ridgway/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Deal untuk nyawanya.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · MASIH HIDUP — 2003 – kini — 01:16–01:29

**Narasi VO**

Ridgway menjalani hukuman seumur hidup di penjara Washington tanpa parole. Pencarian sisa jasad korban yang belum ditemukan berlanjut bertahun-tahun. Keluarga korban menandai sungai dengan peringatan sunyi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/green-river-ridgway/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Tua di penjara.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:29–01:49

**Narasi VO**

Gary Ridgway mengaku 71 pembunuhan dalam plea deal (2003) untuk menghindari hukuman mati. Ia divonis 48 seumur hidup berturut-turut di Washington dan 1 di Oregon — total 49. Korban terkonfirmasi resmi berjumlah 49 perempuan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/green-river-ridgway/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:49–02:04

**Narasi VO**

Nama-nama korban Green River kini dibacakan dalam peringatan tahunan King County. Task Force Green River menjadi model satuan kasus berantai di AS. Pelajaran institusional: stigmatisasi pekerja seks memperlambat penyelidikan dua dekade.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/green-river-ridgway/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Sungai yang mengingat.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi Green River & vonis 49 seumur hidup. FBI — Penangkapan Ridgway lewat DNA (2001). BBC News — Plea deal & pengakuan 71 pembunuhan (2003).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi Green River & vonis 49 seumur hidup (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Gary_Ridgway
- **FBI** — Penangkapan Ridgway lewat DNA (2001) (resmi) · kecocokan sampel lama
  https://www.fbi.gov/
- **BBC News** — Plea deal & pengakuan 71 pembunuhan (2003) (berita) · vonis tanpa hukuman mati
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py green-river-ridgway` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/green-river-ridgway/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±101 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±13 dtk — BAB · SUNGAI ITU — Korban pertama ditemukan.
- ±12 dtk — BAB · TERUS BERTAMBAH — Selusin tahun pembunuhan.
- ±13 dtk — BAB · DNA BICARA — Ridgway ditangkap.
- ±13 dtk — BAB · MENGAKU 71 KALI — Deal untuk nyawanya.
- ±12 dtk — BAB · MASIH HIDUP — Tua di penjara.
- ±15 dtk — VONIS/JAWABAN — 49 seumur hidup berturut-turut.
- ±14 dtk — SESUDAHNYA — Sungai yang mengingat.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Sepanjang Sungai Green, jasad-jasad perempuan ditemukan selama bertahun-tahun. / Pria yang membunuh mereka bekerja sebagai pengecat truk — dan mengaku 71 kali.

**BAB · SUNGAI ITU — Korban pertama ditemukan.**

1982: jasad perempuan mulai ditemukan di sepanjang Green River, King County. //
Usianya belasan hingga dua puluhan; banyak yang pekerja seks jalanan. //
Pasukan polisi khusus ‘Green River Task Force’ dibentuk.

**BAB · TERUS BERTAMBAH — Selusin tahun pembunuhan.**

Pembunuhan berlanjut hingga 1998. / Ridgway membunuh dengan modus menjemput korban sebagai pelanggan. //
Ia adalah warga berkamuflase: pengecat truk Boeing, ayah, suami. //
Puluhan perempuan hilang dalam masa itu.

**BAB · DNA BICARA — Ridgway ditangkap.**

Pengujian DNA akhirnya mencocokkan air liur Ridgway dengan bukti dari TKP lama. //
30 November 2001, ia ditangkap di pabriknya di Renton. //
Untuk pertama kalinya tersangka Green River punya wajah resmi.

**BAB · MENGAKU 71 KALI — Deal untuk nyawanya.**

Ridgway mengaku 71 pembunuhan dan menunjukkan lokasi-lokasi baru sebagai imbalan bebas hukuman mati. //
Jaksa menerima 48 seumur hidup di Washington (+1 Oregon) = 49. //
Korban terkonfirmasi resmi: 49 nama.

**BAB · MASIH HIDUP — Tua di penjara.**

Ridgway menjalani hukuman seumur hidup di penjara Washington tanpa parole. //
Pencarian sisa jasad korban yang belum ditemukan berlanjut bertahun-tahun. //
Keluarga korban menandai sungai dengan peringatan sunyi.

**VONIS/JAWABAN — 49 seumur hidup berturut-turut.**

Gary Ridgway mengaku 71 pembunuhan dalam plea deal (2003) untuk menghindari hukuman mati. //
Ia divonis 48 seumur hidup berturut-turut di Washington dan 1 di Oregon — total 49. //
Korban terkonfirmasi resmi berjumlah 49 perempuan.

**SESUDAHNYA — Sungai yang mengingat.**

Nama-nama korban Green River kini dibacakan dalam peringatan tahunan King County. //
Task Force Green River menjadi model satuan kasus berantai di AS. //
Pelajaran institusional: stigmatisasi pekerja seks memperlambat penyelidikan dua dekade.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Gary L. Ridgway
- 49 korban terkonfirmasi
- Green River, King County
- King County Jail, Seattle
- Cocok DNA 2001
- Pengakuan lokasi 71 korban
- AS
- DNA
- TKP
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

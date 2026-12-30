# JEFFREY DAHMER — MONSTER MILWAUKEE
**Vertikal 9:16 | Durasi VO aktual ±157 detik (voice senja) | Status: historis**

## Ringkasan editorial

Jeffrey Dahmer membunuh 17 korban laki-laki antara 1978 dan Juli 1991, sebagian besar di Milwaukee dan Ohio. Ia ditangkap 22 Juli 1991 setelah Tracy Edwards kabur dengan borgol di pergelangan. Di Wisconsin ia divonis 15 seumur hidup berturut-turut (1992). Dahmer dipukuli tewas sesama narapidana pada 1994. Kegagalan polisi — termasuk pengembalian remaja Konerak Sinthasomphone (14) kepada Dahmer pada Mei 1991 — menjadi kritik institusional besar.

Dahmer divonis 15 hukuman seumur hidup berturut-turut di Wisconsin (1992) dan 1 seumur hidup di Ohio. Ia dipukuli hingga tewas oleh narapidana lain, Christopher Scarver, pada 28 Nov 1994 di penjara Columbia (Wisconsin) — bukan dihukum mati oleh negara. Jumlah korban resmi: 17 laki-laki & remaja laki-laki, mayoritas kulit berwarna, 1978–1991.

Peringatan konten: Pembunuhan berantai dengan kanibalisme & nekrofilia. Dinarasikan paling ringkas, tanpa detail mutilasi.

Pertanyaan sentral yang dijawab narasi: Steven Hicks, 18 tahun. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/jeffrey-dahmer/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Jeffrey Dahmer** (tokoh · TERPIDANA · 16 SEUMUR HIDUP) — Pembunuh berantai Milwaukee; divonis 1992, tewas 1994 di penjara. · foto: ada
- **Tracy Edwards** (tokoh · SAKSI KUNCI · SELAMAT) — Kabur dengan borgol 22 Jul 1991 dan menuntun polisi ke Apartemen 213. · foto: belum tersedia (placeholder berlabel)
- **Konerak Sinthasomphone** (tokoh · KORBAN · 14 TAHUN) — Remaja Laos yang oleh polisi dikembalikan kepada Dahmer pada Mei 1991. · foto: belum tersedia (placeholder berlabel)
- **Oxford Apartments 924, Milwaukee** (tempat) — Apartemen 213 tempat Dahmer ditangkap dengan bukti foto polaroid. · foto: belum tersedia (placeholder berlabel)
- **Columbia Correctional Institution, Wisconsin** (tempat) — Penjara tempat Dahmer tewas dipukuli narapidana 1994. · foto: ada
- **Foto polaroid korban** (bukti) — Bukti yang ditemukan polisi di apartemen Dahmer. · foto: ada
- **Borgol korban kabur** (bukti) — Tracy Edwards membawa borgol yang gagal dilepas Dahmer. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Apartemen 213 Milwaukee: bau busuk dikeluhkan tetangga, kejahatan mengerikan tersembunyi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Columbia Correctional Institution, Wisconsin) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · KORBAN PERTAMA — 18 Juni 1978 — 00:08–00:24

**Narasi VO**

18 Juni 1978, Jeffrey Dahmer yang berusia 18 tahun membunuh hitchhiker Steven Hicks di Ohio. Ia berhenti membunuh selama sembilan tahun. Lalu Milwaukee menjadi panggungnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Steven Hicks, 18 tahun.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · MILWAUKEE — 1987 – 1991 — 00:24–00:43

**Narasi VO**

Antara 1987 dan 1991 Dahmer membunuh belasan korban lagi — terutama di Milwaukee. Tetangga mengeluh bau busuk dari Apartemen 924 North 25th Street. Polisi mengabaikan sebagian keluhan itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 17 korban.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · KONERAK — 27 Mei 1991 — 00:43–01:05

**Narasi VO**

27 Mei 1991 remaja Konerak Sinthasomphone (14) kabur telanjang dari apartemen Dahmer. Tetangga menelepon 911; polisi datang — dan mengembalikan anak itu kepada Dahmer soal ‘kekasih dewasa’ yang mabuk. Konerak dibunuh malam itu juga. Namanya menjadi simbol kegagalan aparat.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kesalahan polisi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · BORGOL ITU — 22 Juli 1991 — 01:05–01:22

**Narasi VO**

22 Juli 1991, Tracy Edwards kabur dari apartemen dengan satu borgol masih di pergelangan. Dua polisi membawanya kembali ke Apartemen 213 — dan melihat foto polaroid mayat. Dahmer ditangkap malam itu juga.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Tracy Edwards kabur.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · 15 SEUMUR HIDUP — Februari 1992 — 01:22–01:38

**Narasi VO**

1992 Dahmer divonis 15 hukuman seumur hidup berturut-turut di Wisconsin. Ia kemudian divonis satu seumur hidup lagi di Ohio. Total 16 seumur hidup — tanpa hukuman mati (Wisconsin).

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Devonis di Wisconsin.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. BAB · TEWAS DI PENJARA — 28 November 1994 — 01:38–01:54

**Narasi VO**

28 November 1994, narapidana Christopher Scarver memukuli Dahmer hingga tewas di penjara Columbia. Negara tidak sempat mengeksekusinya. 17 keluarga tetap hidup dengan lubang yang tidak tertutup pengadilan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dibunuh sesama narapidana.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:54–02:15

**Narasi VO**

Dahmer divonis 15 seumur hidup berturut-turut di Wisconsin dan 1 seumur hidup di Ohio. Ia tewas dipukuli narapidana Christopher Scarver pada 28 Nov 1994. Korban resmi 17 orang; keluarga korban terus menuntut pertanggungjawaban kegagalan polisi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 02:15–02:37

**Narasi VO**

Gedung Oxford Apartments dibongkar; lahan kosong di North 25th Street menjadi taman peringatan tak resmi. Kegagalan polisi 27 Mei 1991 diusut hingga pimpinan kepolisian Milwaukee mundur sebagian. 17 nama korban dibacakan tiap peringatan — Dahmer tidak lebih terkenal dari mereka seharusnya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/jeffrey-dahmer/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Apartemen itu dibongkar.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi 17 korban, penangkapan & vonis. FBI / Milwaukee PD via pemberitaan — Penangkapan Dahmer 22 Juli 1991 — Tracy Edwards kabur. BBC News — Vonis 15 seumur hidup di Wisconsin (1992).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi 17 korban, penangkapan & vonis (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Jeffrey_Dahmer
- **FBI / Milwaukee PD via pemberitaan** — Penangkapan Dahmer 22 Juli 1991 — Tracy Edwards kabur (resmi) · Apartemen 213
  https://www.fbi.gov/
- **BBC News** — Vonis 15 seumur hidup di Wisconsin (1992) (berita) · sidang Dahmer
  https://www.bbc.com/news
- **Wisconsin DOC** — Kematian Dahmer dipukuli Scarver 1994 (resmi) · Columbia Correctional
  https://doc.wi.gov/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 3 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py jeffrey-dahmer` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/jeffrey-dahmer/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±119 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±11 dtk — BAB · KORBAN PERTAMA — Steven Hicks, 18 tahun.
- ±12 dtk — BAB · MILWAUKEE — 17 korban.
- ±17 dtk — BAB · KONERAK — Kesalahan polisi.
- ±14 dtk — BAB · BORGOL ITU — Tracy Edwards kabur.
- ±12 dtk — BAB · 15 SEUMUR HIDUP — Devonis di Wisconsin.
- ±12 dtk — BAB · TEWAS DI PENJARA — Dibunuh sesama narapidana.
- ±16 dtk — VONIS/JAWABAN — 16 seumur hidup. Mati tanpa eksekusi.
- ±18 dtk — SESUDAHNYA — Apartemen itu dibongkar.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Apartemen 213 Milwaukee: bau busuk dikeluhkan tetangga, kejahatan mengerikan tersembunyi.

**BAB · KORBAN PERTAMA — Steven Hicks, 18 tahun.**

18 Juni 1978, Jeffrey Dahmer yang berusia 18 tahun membunuh hitchhiker Steven Hicks di Ohio. //
Ia berhenti membunuh selama sembilan tahun. //
Lalu Milwaukee menjadi panggungnya.

**BAB · MILWAUKEE — 17 korban.**

Antara 1987 dan 1991 Dahmer membunuh belasan korban lagi — terutama di Milwaukee. //
Tetangga mengeluh bau busuk dari Apartemen 924 North 25th Street. //
Polisi mengabaikan sebagian keluhan itu.

**BAB · KONERAK — Kesalahan polisi.**

27 Mei 1991 remaja Konerak Sinthasomphone (14) kabur telanjang dari apartemen Dahmer. //
Tetangga menelepon 911; polisi datang — dan mengembalikan anak itu kepada Dahmer soal ‘kekasih dewasa’ yang mabuk. //
Konerak dibunuh malam itu juga. / Namanya menjadi simbol kegagalan aparat.

**BAB · BORGOL ITU — Tracy Edwards kabur.**

22 Juli 1991, Tracy Edwards kabur dari apartemen dengan satu borgol masih di pergelangan. //
Dua polisi membawanya kembali ke Apartemen 213 — dan melihat foto polaroid mayat. //
Dahmer ditangkap malam itu juga.

**BAB · 15 SEUMUR HIDUP — Devonis di Wisconsin.**

1992 Dahmer divonis 15 hukuman seumur hidup berturut-turut di Wisconsin. //
Ia kemudian divonis satu seumur hidup lagi di Ohio. //
Total 16 seumur hidup — tanpa hukuman mati (Wisconsin).

**BAB · TEWAS DI PENJARA — Dibunuh sesama narapidana.**

28 November 1994, narapidana Christopher Scarver memukuli Dahmer hingga tewas di penjara Columbia. //
Negara tidak sempat mengeksekusinya. //
17 keluarga tetap hidup dengan lubang yang tidak tertutup pengadilan.

**VONIS/JAWABAN — 16 seumur hidup. Mati tanpa eksekusi.**

Dahmer divonis 15 seumur hidup berturut-turut di Wisconsin dan 1 seumur hidup di Ohio. //
Ia tewas dipukuli narapidana Christopher Scarver pada 28 Nov 1994. //
Korban resmi 17 orang; keluarga korban terus menuntut pertanggungjawaban kegagalan polisi.

**SESUDAHNYA — Apartemen itu dibongkar.**

Gedung Oxford Apartments dibongkar; lahan kosong di North 25th Street menjadi taman peringatan tak resmi. //
Kegagalan polisi 27 Mei 1991 diusut hingga pimpinan kepolisian Milwaukee mundur sebagian. //
17 nama korban dibacakan tiap peringatan — Dahmer tidak lebih terkenal dari mereka seharusnya.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Jeffrey Dahmer
- Tracy Edwards
- Konerak Sinthasomphone
- Oxford Apartments 924, Milwaukee
- Columbia Correctional Institution, Wisconsin
- Foto polaroid korban
- Borgol korban kabur
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

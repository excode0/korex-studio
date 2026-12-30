# MUNIR — RACUN DI KETINGGIAN 30.000 KAKI
**Vertikal 9:16 | Durasi VO aktual ±130 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Munir Said Thalib, direktur Imparsial dan aktivis Kontras, meninggal 7 September 2004 dalam penerbangan Garuda Jakarta–Amsterdam setelah meminum kopi yang disajikan di kabin. Autopsi di Amsterdam menemukan arsenik. Pollycarpus Budiono Priyanto, eks-pilot Garuda yang menumpang sebagai penumpang misterius/‘jurnalis’, divonis pembunuhan. Laporan Tim Pencari Fakta (TPFG) menuding keterlibatan pejabat BIN termasuk Muchdi Pr; Muchdi bebas di pengadilan. Siapa pemesannya tetap menjadi misteri hukum Indonesia.

Pollycarpus Priyanto divonis 14 tahun (vonis berubah di tingkat kasasi). Pencarian pemesan di balik layar — sejumlah nama pejabat disebut dalam laporan investigasi — tidak pernah berakhir di vonis baru yang inkrah. Tahun 2024–2025 istilah pembunuhan berencana kembali diberitakan terkait nama besar; forum ini tetap menandai: belum ada putusan inkrah baru.

Peringatan konten: Pembunuhan dengan arsenik. Tidak menampilkan visual racun.

Pertanyaan sentral yang dijawab narasi: Kopi di ketinggian. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/munir-thalib/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Munir Said Thalib** (tokoh · KORBAN · AKTIVIS HAM) — Pendiri Kontras & Imparsial. Meninggal di pesawat GA-974. · foto: ada
- **Pollycarpus Budiono Priyanto** (tokoh · TERDAKWA · DIVONIS) — Mantan pilot Garuda yang berada di pesawat yang sama. · foto: belum tersedia (placeholder berlabel)
- **Muchdi Pr.** (tokoh · TERDAKWA (DIBEBASKAN)) — Mantan deputi BIN; dibebaskan pengadilan 2008. · foto: ada
- **Pesawat Garuda GA-974** (tempat) — Rute Jakarta–Singapura–Amsterdam; Munir wafat di udara. · foto: belum tersedia (placeholder berlabel)
- **Amsterdam, Belanda** (tempat) — Kota autopsi yang menemukan arsenik pada tubuh Munir. · foto: ada
- **Cangkir kopi di kabin** (bukti) — Sarana arsenik ditemukan pada tubuh korban setelah autopsi Belanda. · foto: ada
- **Laporan Tim Pencari Fakta** (bukti) — TPFG menelusuri jejak pejabat di balik pembunuhan (2005). · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:07

**Narasi VO**

Di atas Samudra Hindia, seorang aktivis tewas keracunan arsenik. Kopi di kabin itulah buktinya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Amsterdam, Belanda) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · PENERBANGAN TERAKHIR — 7 September 2004 — 00:07–00:24

**Narasi VO**

7 September 2004. Munir naik Garuda GA-974 menuju Amsterdam untuk kuliah program master. Di kabin ia meminum kopi yang disajikan awak. Tak lama kemudian ia merasa sakit. Di ketinggian Samudra Hindia, Munir meninggal.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kopi di ketinggian.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · AUTOPSI BELANDA — September 2004 — 00:24–00:39

**Narasi VO**

Autopsi di Amsterdam menemukan arsenik — racun yang tidak wajar berada di tubuh manusia. Sebab kematian berubah status: dari sakit biasa menjadi pembunuhan. Penyidik menelusuri siapa yang bisa mengakses minumannya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Arsenik.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · TPFG — Desember 2005 — 00:39–00:56

**Narasi VO**

Tim Pencari Fakta bentukan presiden menyerahkan laporan: ada dugaan keterlibatan pejabat BIN. Nama deputi Muchdi Pr disebut dalam jejak komunikasi dengan Pollycarpus. Laporan itu sendiri tidak menjatuhkan vonis — ia membuka pintu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Nama-nama besar muncul.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · POLLYCARPUS — 2005 – 2006 — 00:56–01:09

**Narasi VO**

Pollycarpus, mantan pilot Garuda, terbukti ikut dalam penerbangan itu tanpa alasan sah yang jelas. Menurut dakwaan, ia mengotak-atik kursi dan minuman korban. Pengadilan menjatuhkan vonis panjang kepadanya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Pilot di pesawat yang sama.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · MUCHDI BEBAS — 2008 — 01:09–01:23

**Narasi VO**

Muchdi Pr diadili atas dugaan peran pemesanan — dan dibebaskan pengadilan. Vonis Pollycarpus berubah di kasasi, namun tetap pidana penjara panjang. Tidak ada vonis pemesan yang inkrah hingga hari ini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Satu bebas, satu misteri.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. BAB · MASIH DIBICARAKAN — 2024 – 2025 — 01:23–01:38

**Narasi VO**

Dua dekade berlalu, nama-nama lama kembali muncul di pemberitaan dan debat publik. Hingga kini belum ada putusan inkrah baru soal pemesan. Kasus ini menjadi cermin: vonis eksekutor tidak sama dengan jawaban utuh.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Nama itu kembali.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:38–01:51

**Narasi VO**

Pollycarpus divonis penjara panjang atas pembunuhan Munir. Muchdi Pr dibebaskan oleh pengadilan. Hingga hari ini tidak ada putusan inkrah yang menyebut siapa pemesan akhir pembunuhan berencana itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 01:51–02:10

**Narasi VO**

Munir dikenang sebagai simbol pembela HAM Indonesia; makamnya di Malang kerap diziarahi. Keluarga dan aktivis terus menuntut pengungkapan penuh serta pengesahan peringatan resmi. Pelajaran institusional: perlindungan saksi dan kemandirian penyidikan menentukan apakah misteri bisa ditutup alat hukum.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/munir-thalib/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Belum selesai.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi kematian, autopsi arsenik & TPFG. Wikipedia — Perkara Pollycarpus. Kompas / Tempo — Laporan Tim Pencari Fakta (2005) — ringkasan pemberitaan.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi kematian, autopsi arsenik & TPFG (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Munir_Said_Thalib
- **Wikipedia** — Perkara Pollycarpus (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Pollycarpus_Priyanto
- **Kompas / Tempo** — Laporan Tim Pencari Fakta (2005) — ringkasan pemberitaan (berita) · dugaan pejabat BIN menurut TPFG
  https://www.kompas.com/
- **Reuters / AFP via media Indonesia** — Autopsi Belanda menemukan arsenik (berita) · September 2004
  https://www.reuters.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 2 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py munir-thalib` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/munir-thalib/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±115 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±15 dtk — BAB · PENERBANGAN TERAKHIR — Kopi di ketinggian.
- ±13 dtk — BAB · AUTOPSI BELANDA — Arsenik.
- ±14 dtk — BAB · TPFG — Nama-nama besar muncul.
- ±12 dtk — BAB · POLLYCARPUS — Pilot di pesawat yang sama.
- ±13 dtk — BAB · MUCHDI BEBAS — Satu bebas, satu misteri.
- ±14 dtk — BAB · MASIH DIBICARAKAN — Nama itu kembali.
- ±12 dtk — VONIS/JAWABAN — Eksekutor divonis. Pemesan: misteri.
- ±16 dtk — SESUDAHNYA — Belum selesai.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Di atas Samudra Hindia, seorang aktivis tewas keracunan arsenik. / Kopi di kabin itulah buktinya.

**BAB · PENERBANGAN TERAKHIR — Kopi di ketinggian.**

7 September 2004. / Munir naik Garuda GA-974 menuju Amsterdam untuk kuliah program master. //
Di kabin ia meminum kopi yang disajikan awak. / Tak lama kemudian ia merasa sakit. //
Di ketinggian Samudra Hindia, Munir meninggal.

**BAB · AUTOPSI BELANDA — Arsenik.**

Autopsi di Amsterdam menemukan arsenik — racun yang tidak wajar berada di tubuh manusia. //
Sebab kematian berubah status: dari sakit biasa menjadi pembunuhan. //
Penyidik menelusuri siapa yang bisa mengakses minumannya.

**BAB · TPFG — Nama-nama besar muncul.**

Tim Pencari Fakta bentukan presiden menyerahkan laporan: ada dugaan keterlibatan pejabat BIN. //
Nama deputi Muchdi Pr disebut dalam jejak komunikasi dengan Pollycarpus. //
Laporan itu sendiri tidak menjatuhkan vonis — ia membuka pintu.

**BAB · POLLYCARPUS — Pilot di pesawat yang sama.**

Pollycarpus, mantan pilot Garuda, terbukti ikut dalam penerbangan itu tanpa alasan sah yang jelas. //
Menurut dakwaan, ia mengotak-atik kursi dan minuman korban. //
Pengadilan menjatuhkan vonis panjang kepadanya.

**BAB · MUCHDI BEBAS — Satu bebas, satu misteri.**

Muchdi Pr diadili atas dugaan peran pemesanan — dan dibebaskan pengadilan. //
Vonis Pollycarpus berubah di kasasi, namun tetap pidana penjara panjang. //
Tidak ada vonis pemesan yang inkrah hingga hari ini.

**BAB · MASIH DIBICARAKAN — Nama itu kembali.**

Dua dekade berlalu, nama-nama lama kembali muncul di pemberitaan dan debat publik. //
Hingga kini belum ada putusan inkrah baru soal pemesan. //
Kasus ini menjadi cermin: vonis eksekutor tidak sama dengan jawaban utuh.

**VONIS/JAWABAN — Eksekutor divonis. Pemesan: misteri.**

Pollycarpus divonis penjara panjang atas pembunuhan Munir. //
Muchdi Pr dibebaskan oleh pengadilan. //
Hingga hari ini tidak ada putusan inkrah yang menyebut siapa pemesan akhir pembunuhan berencana itu.

**SESUDAHNYA — Belum selesai.**

Munir dikenang sebagai simbol pembela HAM Indonesia; makamnya di Malang kerap diziarahi. //
Keluarga dan aktivis terus menuntut pengungkapan penuh serta pengesahan peringatan resmi. //
Pelajaran institusional: perlindungan saksi dan kemandirian penyidikan menentukan apakah misteri bisa ditutup alat hukum.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Munir Said Thalib
- Pollycarpus Budiono Priyanto
- Muchdi Pr.
- Pesawat Garuda GA-974
- Amsterdam, Belanda
- Cangkir kopi di kabin
- Laporan Tim Pencari Fakta
- BIN
- GA
- HAM
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

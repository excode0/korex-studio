# KOPI SIANIDA — CANGKIR YANG DIBAWA KE PENGADILAN
**Vertikal 9:16 | Durasi VO aktual ±131 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Menurut dakwaan, Jessica Kumala Wongso menaruh sianida pada kopi yang diminum Wayan Mirna Salihin di Café Olivier (Grand Indonesia) pada 6 Januari 2016. Bukti paling disorot: rekaman CCTV (Jessica terlihat menuang sesuatu ke kopi), laboratorium menemukan sianida di lambung dan cangkir, serta motif yang didakwakan jaksa. Pengadilan menjatuhkan 20 tahun penjara; Ahli toksikologi dan sumber sianida menjadi perdebatan publik hingga hari ini.

Jessica Kumala Wongso divonis 20 tahun (PN Jakpus, 27 Okt 2016); banding & kasasi ditolak. Peninjauan kembali ditolak MA (2024 pemberitaan). Ia membantah dan tim kuasa hukumnya mempertahankan klaim keracunan makanan.

Peringatan konten: Kematian akibat sianida. Tidak ada visual racun atau autopsi grafis.

Pertanyaan sentral yang dijawab narasi: Kopi untuk Mirna. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/kopi-sianida-jessica-wongso/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Jessica Kumala Wongso** (tokoh · TERDAKWA · DIVONIS 20 TAHUN) — Sahabat Mirna yang menuang kopi. Membantah di pengadilan. · foto: ada
- **Wayan Mirna Salihin** (tokoh · KORBAN) — Perempuan 27 tahun yang meninggal 6 Januari 2016 di Café Olivier. · foto: belum tersedia (placeholder berlabel)
- **Hani Valentina** (tokoh · SAKSI KUNCI) — Datang lebih dulu dan ikut memesan minuman; saksi kunci soal kondisi kopi. · foto: belum tersedia (placeholder berlabel)
- **Café Olivier, Grand Indonesia** (tempat) — Tempat kopi disajikan dan Mirna kolaps, 6 Januari 2016. · foto: ada
- **Pengadilan Negeri Jakarta Pusat** (tempat) — Tempat sidang 2016 dan vonis 20 tahun. · foto: belum tersedia (placeholder berlabel)
- **Rekaman CCTV Café Olivier** (bukti) — Menunjukkan Jessica menuang sesuatu ke cangkir sebelum disajikan. · foto: ada
- **Hasil lab sianida** (bukti) — Sianida terdeteksi pada lambung Mirna dan sisa kopi di cangkir. · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Satu cangkir kopi Vietnam. Puluhan menit kemudian, nyawa melayang. Yang membawanya ke meja: sahabatnya sendiri?

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Café Olivier, Grand Indonesia) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · CANGKIR ITU — 6 Januari 2016 · 16.30 — 00:08–00:25

**Narasi VO**

6 Januari 2016. Mirna Salihin bertemu dua sahabatnya di Café Olivier, Grand Indonesia. Menurut dakwaan, Jessica menuang sianida ke kopi Vietnam pesanan Mirna sebelum pelayan mengantarnya. Tiga puluh menit kemudian Mirna kejang dan meninggal.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kopi untuk Mirna.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · AUTOPSI — 9 Januari 2016 — 00:25–00:38

**Narasi VO**

Autopsi menemukan sianida di lambung Mirna. Lab juga menemukan jejak yang sama pada cangkir. Publik mengenalnya sebagai kasus kopi sianida. Pertanyaannya sekarang: siapa yang menaruhnya?

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Racun ditemukan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · CCTV — Januari 2016 — 00:38–00:53

**Narasi VO**

Penyidik memutar CCTV: Jessica tampak menuang sesuatu ke dalam kopi sebelum gelas berpindah meja. Bagi jaksa, itu momen paling memberatkan. Bagi tim pembela, rekaman saja tidak menyebut zat apa yang dituang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Rekaman yang bicara.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · SIDANG — Juni 2016 — 00:53–01:08

**Narasi VO**

Sidang dimulai di PN Jakarta Pusat. Jaksa menghadirkan ahli toksikologi soal efek sianida. Ahli forensik dari kedua pihak berselisih soal dosis, gejala, dan sumber zat. Setiap istilah kimia menjadi headline.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua ahli, dua kesimpulan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · VONIS — 27 Oktober 2016 — 01:08–01:19

**Narasi VO**

Majelis hakim memvonis Jessica 20 tahun penjara. Hakim menilai unsur pembunuhan berencana terpenuhi menurut dakwaan. Jessica seketika menyatakan banding.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 20 tahun.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. BAB · SESUDAHNYA — 2016 – 2024 — 01:19–01:34

**Narasi VO**

Banding dan kasasi ditolak; vonis 20 tahun berkekuatan hukum tetap. Peninjauan kembali di MA juga ditolak, menurut pemberitaan. Kasus ini tetap menjadi tolok ukur publik soal bukti forensik.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Banding ditolak. Debat berlanjut.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:34–01:51

**Narasi VO**

Pengadilan menilai Jessica terbukti membunuh berencana sebagaimana dakwaan. Vonis 20 tahun dikuatkan di tingkat banding dan kasasi. Pembela dan sebagian pakar tetap mempertanyakan bukti taksonomi zat — vonis yang inkrah tidak menghapus perdebatan ilmiah itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 01:51–02:10

**Narasi VO**

Kasus ini menjadikan CCTV ruang publik dan lab toksikologi pusat perkara pembunuhan Indonesia modern. Film dokumenter internasional (2023) memicu diskusi ulang soal motif dan bukti. Wayan Mirna Salihin yang jadi korban tidak pernah bicara membela dirinya — rekaman dan lab yang berbicara.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/kopi-sianida-jessica-wongso/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Pelajaran bukti.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi kematian & sidang kopi sianida. Wikipedia — Profil Jessica & putusan 20 tahun. Kompas / Detik — Vonis 20 tahun Jessica Wongso.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi kematian & sidang kopi sianida (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Murder_of_Wayan_Mirna_Salihin
- **Wikipedia** — Profil Jessica & putusan 20 tahun (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Jessica_Wongso
- **Kompas / Detik** — Vonis 20 tahun Jessica Wongso (berita) · 27 Okt 2016, PN Jakarta Pusat
  https://www.kompas.com/
- **Detik** — Rekaman CCTV Café Olivier sebagai barang bukti (berita) · momen menuang di meja café
  https://news.detik.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 4 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py kopi-sianida-jessica-wongso` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/kopi-sianida-jessica-wongso/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±115 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±15 dtk — BAB · CANGKIR ITU — Kopi untuk Mirna.
- ±11 dtk — BAB · AUTOPSI — Racun ditemukan.
- ±14 dtk — BAB · CCTV — Rekaman yang bicara.
- ±13 dtk — BAB · SIDANG — Dua ahli, dua kesimpulan.
- ±8 dtk — BAB · VONIS — 20 tahun.
- ±12 dtk — BAB · SESUDAHNYA — Banding ditolak. Debat berlanjut.
- ±16 dtk — VONIS/JAWABAN — 20 tahun, inkrah.
- ±19 dtk — SESUDAHNYA — Pelajaran bukti.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Satu cangkir kopi Vietnam. / Puluhan menit kemudian, nyawa melayang. / Yang membawanya ke meja: sahabatnya sendiri?

**BAB · CANGKIR ITU — Kopi untuk Mirna.**

6 Januari 2016. / Mirna Salihin bertemu dua sahabatnya di Café Olivier, Grand Indonesia. //
Menurut dakwaan, Jessica menuang sianida ke kopi Vietnam pesanan Mirna sebelum pelayan mengantarnya. //
Tiga puluh menit kemudian Mirna kejang dan meninggal.

**BAB · AUTOPSI — Racun ditemukan.**

Autopsi menemukan sianida di lambung Mirna. / Lab juga menemukan jejak yang sama pada cangkir. //
Publik mengenalnya sebagai kasus kopi sianida. //
Pertanyaannya sekarang: siapa yang menaruhnya?

**BAB · CCTV — Rekaman yang bicara.**

Penyidik memutar CCTV: Jessica tampak menuang sesuatu ke dalam kopi sebelum gelas berpindah meja. //
Bagi jaksa, itu momen paling memberatkan. //
Bagi tim pembela, rekaman saja tidak menyebut zat apa yang dituang.

**BAB · SIDANG — Dua ahli, dua kesimpulan.**

Sidang dimulai di PN Jakarta Pusat. / Jaksa menghadirkan ahli toksikologi soal efek sianida. //
Ahli forensik dari kedua pihak berselisih soal dosis, gejala, dan sumber zat. //
Setiap istilah kimia menjadi headline.

**BAB · VONIS — 20 tahun.**

Majelis hakim memvonis Jessica 20 tahun penjara. //
Hakim menilai unsur pembunuhan berencana terpenuhi menurut dakwaan. //
Jessica seketika menyatakan banding.

**BAB · SESUDAHNYA — Banding ditolak. Debat berlanjut.**

Banding dan kasasi ditolak; vonis 20 tahun berkekuatan hukum tetap. //
Peninjauan kembali di MA juga ditolak, menurut pemberitaan. //
Kasus ini tetap menjadi tolok ukur publik soal bukti forensik.

**VONIS/JAWABAN — 20 tahun, inkrah.**

Pengadilan menilai Jessica terbukti membunuh berencana sebagaimana dakwaan. //
Vonis 20 tahun dikuatkan di tingkat banding dan kasasi. //
Pembela dan sebagian pakar tetap mempertanyakan bukti taksonomi zat — vonis yang inkrah tidak menghapus perdebatan ilmiah itu.

**SESUDAHNYA — Pelajaran bukti.**

Kasus ini menjadikan CCTV ruang publik dan lab toksikologi pusat perkara pembunuhan Indonesia modern. //
Film dokumenter internasional (2023) memicu diskusi ulang soal motif dan bukti. //
Wayan Mirna Salihin yang jadi korban tidak pernah bicara membela dirinya — rekaman dan lab yang berbicara.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Jessica Kumala Wongso
- Wayan Mirna Salihin
- Hani Valentina
- Café Olivier, Grand Indonesia
- Pengadilan Negeri Jakarta Pusat
- Rekaman CCTV Café Olivier
- Hasil lab sianida
- CCTV
- MA
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

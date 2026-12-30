# E-KTP — RP 2,3 TRILIUN DALAM SATU KARTU
**Vertikal 9:16 | Durasi VO aktual ±125 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Proyek e-KTP (2012) senilai Rp 5,9 triliun menghasilkan kerugian negara sekitar Rp 2,3 triliun menurut audit dan dakwaan KPK. Setya Novanto — saat itu ketua Komisi III, lalu Ketua DPR — divonis 15 tahun penjara karena mengatur pemenangan konsorsium & menerima uang haram. Puluhan pejabat dan pengusaha ikut diadili. Kasus ini adalah korupsi terbesar era pasca-Reformasi dari sisi nilai proyek negara.

Setya Novanto divonis 15 tahun (PN Tipikor 2018), dikuatkan banding & kasasi. Sejumlah pejabat & swasta lain divonis terpisah. Nilai kerugian negara menurut dakwaan & putusan sekitar Rp 2,3 triliun.

Peringatan konten: Korupsi tata negara. Tidak ada korban jiwa.

Pertanyaan sentral yang dijawab narasi: Satu kartu untuk semua warga. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/e-ktp-setya-novanto/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Setya Novanto** (tokoh · TERPIDANA · 15 TAHUN) — Ketua Komisi III/DPR yang mengatur proyek e-KTP. · foto: ada
- **Andi Agustinus alias Andi Narogong** (tokoh · PERANTARA · TERPIDANA) — Penghubung konsorsium dengan pejabat-terpidana lain. · foto: ada
- **Irman & Sugiharto** (tokoh · PEJABAT KEMENDAGRI · TERPIDANA) — Pejabat pelaksana proyek yang turut divonis. · foto: belum tersedia (placeholder berlabel)
- **Kompleks Parlemen, Senayan** (tempat) — Tempat politik anggaran proyek digodok & nama tersangka diumumkan. · foto: belum tersedia (placeholder berlabel)
- **Pengadilan Tipikor Jakarta** (tempat) — Tempat vonis Setya Novanto (2018) dan terdakwa lain. · foto: belum tersedia (placeholder berlabel)
- **Dokumen proyek Rp 5,9 T** (bukti) — Nilai kontrak konsorsium e-KTP 2012. · foto: ada
- **Aliran uang dakwaan** (bukti) — Uang haram didakwakan mengalir ke banyak pihak menurut KPK. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:11

**Narasi VO**

1,7 juta KTP elektronik salah cetak dibayar penuh. Rp 2,3 triliun hilang — dan kursi ketua DPR jadi tersangka.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/e-ktp-setya-novanto/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Setya Novanto) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: soft impact.

### 02. BAB · PROYEK — 2012 — 00:11–00:28

**Narasi VO**

Tahun 2012, negara memulai proyek e-KTP senilai sekitar Rp 5,9 triliun. Konsorsium pemenang didakwakan diatur sejak awal oleh jaringan politik. Kerugian negara kelak ditaksir mencapai Rp 2,3 triliun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/e-ktp-setya-novanto/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Satu kartu untuk semua warga.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 03. BAB · KPK MASUK — 2016 — 00:28–00:47

**Narasi VO**

KPK membuka penyidikan. Nama Setya Novanto — Ketua Komisi III, lalu Ketua DPR — muncul di dakwaan awal. Publik menyaksikan ketua parlemen disebut penerima aliran dana proyeknya sendiri. Novanto membantah dan melawan lewat praperadilan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/e-ktp-setya-novanto/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Nama ketua DPR muncul.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 04. BAB · PERANTARA — 2017 — 00:47–01:00

**Narasi VO**

Andi Agustinus alias Andi Narogong divonis sebagai perantara. Di sidangnya, nama-nama besar disebut menerima fee proyek. Istilah ‘proyek surga’ untuk koruptor menjadi olok-olok publik.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/e-ktp-setya-novanto/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Andi Narogong bicara.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 05. BAB · NOVANTO DIVONIS — April 2018 — 01:00–01:14

**Narasi VO**

PN Tipikor memvonis Setya Novanto 15 tahun penjara dan uang pengganti miliaran. Banding dan kasasi menguatkan vonis itu. Salah satu korupsi terbesar pasca-Reformasi resmi berpalang hukum.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/e-ktp-setya-novanto/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 15 tahun.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: paper slide.

### 06. BAB · RANTAI PANJANG — 2018 – kini — 01:14–01:29

**Narasi VO**

Puluhan terdakwa e-KTP diadili bergantian hingga sangat lama. Setiap sidang membuka nama baru — publik menyimpulkan proyek ini ‘ dibagi ramai-ramai’. Harga satu kartu elektronik kini menjadi pelajaran termahal Indonesia.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/e-ktp-setya-novanto/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Belum semua selesai.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:29–01:45

**Narasi VO**

PN Tipikor memvonis Setya Novanto 15 tahun penjara (2018). Vonis dikuatkan banding dan kasasi Mahkamah Agung. Puluhan pejabat dan swasta lain divonis dalam perkara terpisah terkait proyek yang sama.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/e-ktp-setya-novanto/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:45–02:04

**Narasi VO**

e-KTP kini dipakai 170 juta lebih warga — layanan publik yang lahir dari skandal. KPK menjadikan kasus ini materi kaderisasi anti-korupsi birokrasi. Debat publik: apakah hukuman 15 tahun cukup untuk kerugian Rp 2,3 triliun?

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/e-ktp-setya-novanto/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Kartu kecil, harga besar.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `procedural-pad`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Profil & vonis kasus e-KTP. Detik (melaporkan dakwaan JPU KPK) — Dakwaan KPK: kerugian negara Rp2,3 triliun (pembacaan dakwaan Novanto). Kompas — Vonis 15 tahun Setya Novanto (PN Tipikor, 24 Apr 2018).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Profil & vonis kasus e-KTP (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Setya_Novanto
- **Detik (melaporkan dakwaan JPU KPK)** — Dakwaan KPK: kerugian negara Rp2,3 triliun (pembacaan dakwaan Novanto) (resmi) · nilai proyek & kerugian negara
  https://news.detik.com/berita/d-3768671/korupsi-e-ktp-setya-novanto-dkk-bikin-rugi-negara-rp-2-3-triliun
- **Kompas** — Vonis 15 tahun Setya Novanto (PN Tipikor, 24 Apr 2018) (berita) · PN Tipikor 2018
  https://nasional.kompas.com/read/2018/04/24/14032151/setya-novanto-divonis-15-tahun-penjara
- **Hukumonline** — Dakwaan KPK: pertemuan Novanto dengan Andi Narogong (saksi Irman/Sugiharto) (berita) · sidang perantara
  https://www.hukumonline.com/berita/a/mengungkap-nama-nama-besar-dan-sepak-terjang-dua-terdakwa-korupsi-e-ktp-lt58c146c6f06e3

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 3 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py e-ktp-setya-novanto` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/e-ktp-setya-novanto/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±99 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±12 dtk — BAB · PROYEK — Satu kartu untuk semua warga.
- ±15 dtk — BAB · KPK MASUK — Nama ketua DPR muncul.
- ±11 dtk — BAB · PERANTARA — Andi Narogong bicara.
- ±12 dtk — BAB · NOVANTO DIVONIS — 15 tahun.
- ±13 dtk — BAB · RANTAI PANJANG — Belum semua selesai.
- ±13 dtk — VONIS/JAWABAN — Novanto: 15 tahun.
- ±15 dtk — SESUDAHNYA — Kartu kecil, harga besar.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

1,7 juta KTP elektronik salah cetak dibayar penuh. / Rp 2,3 triliun hilang — dan kursi ketua DPR jadi tersangka.

**BAB · PROYEK — Satu kartu untuk semua warga.**

Tahun 2012, negara memulai proyek e-KTP senilai sekitar Rp 5,9 triliun. //
Konsorsium pemenang didakwakan diatur sejak awal oleh jaringan politik. //
Kerugian negara kelak ditaksir mencapai Rp 2,3 triliun.

**BAB · KPK MASUK — Nama ketua DPR muncul.**

KPK membuka penyidikan. / Nama Setya Novanto — Ketua Komisi III, lalu Ketua DPR — muncul di dakwaan awal. //
Publik menyaksikan ketua parlemen disebut penerima aliran dana proyeknya sendiri. //
Novanto membantah dan melawan lewat praperadilan.

**BAB · PERANTARA — Andi Narogong bicara.**

Andi Agustinus alias Andi Narogong divonis sebagai perantara. //
Di sidangnya, nama-nama besar disebut menerima fee proyek. //
Istilah ‘proyek surga’ untuk koruptor menjadi olok-olok publik.

**BAB · NOVANTO DIVONIS — 15 tahun.**

PN Tipikor memvonis Setya Novanto 15 tahun penjara dan uang pengganti miliaran. //
Banding dan kasasi menguatkan vonis itu. //
Salah satu korupsi terbesar pasca-Reformasi resmi berpalang hukum.

**BAB · RANTAI PANJANG — Belum semua selesai.**

Puluhan terdakwa e-KTP diadili bergantian hingga sangat lama. //
Setiap sidang membuka nama baru — publik menyimpulkan proyek ini ‘ dibagi ramai-ramai’. //
Harga satu kartu elektronik kini menjadi pelajaran termahal Indonesia.

**VONIS/JAWABAN — Novanto: 15 tahun.**

PN Tipikor memvonis Setya Novanto 15 tahun penjara (2018). //
Vonis dikuatkan banding dan kasasi Mahkamah Agung. //
Puluhan pejabat dan swasta lain divonis dalam perkara terpisah terkait proyek yang sama.

**SESUDAHNYA — Kartu kecil, harga besar.**

e-KTP kini dipakai 170 juta lebih warga — layanan publik yang lahir dari skandal. //
KPK menjadikan kasus ini materi kaderisasi anti-korupsi birokrasi. //
Debat publik: apakah hukuman 15 tahun cukup untuk kerugian Rp 2,3 triliun?

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Setya Novanto
- Andi Agustinus alias Andi Narogong
- Irman & Sugiharto
- Kompleks Parlemen, Senayan
- Pengadilan Tipikor Jakarta
- Dokumen proyek Rp 5,9 T
- Aliran uang dakwaan
- DPR
- III
- KPK
- KTP
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

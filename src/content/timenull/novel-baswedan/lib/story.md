# NOVEL BASWEDAN — AIR KERAS PUKUL 05.45
**Vertikal 9:16 | Durasi VO aktual ±128 detik (voice senja) | Status: berjalan**

## Ringkasan editorial

11 April 2017, dua orang mengendarai sepeda motor menyiram air keras ke wajah Novel Baswedan di dekat Masjid Al-Ihsan, kelapa Gading, usai salat subuh. Novel menderita luka berat dan nyaris kehilangan penglihatan mata kiri. Dua anggota Polri — Ronny Bugis & Rahmat Kadir — ditangkap 2019 dan divonis masing-masing 2 tahun (2020). Siapa yang memesan penyerangan ini tidak pernah diadili.

Dua polisi — Ronny Bugis & Rahmat Kadir — divonis 2 tahun oleh PN Jakarta Utara (Feb 2020) atas penyiraman; tuntutan jaksa 1 tahun menuai kritik karena dianggap tidak sebanding luka permanen korban. Siapa pemesan/aktor intelektual tidak pernah terungkap di pengadilan; Novel sendiri menyebut penyerangan terkait kasus besar yang ia tangani (klaimnya). Proses hukum pelaku lapangan selesai, misteri pemesan tetap berjalan di ruang publik.

Peringatan konten: Penyerangan dengan air keras. Tanpa foto luka.

Pertanyaan sentral yang dijawab narasi: Air keras menyambar. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/novel-baswedan/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Novel Baswedan** (tokoh · KORBAN · PENYIDIK KPK) — Penyidik senior KPK yang diserang air keras 11 Apr 2017. · foto: ada
- **Ronny Bugis** (tokoh · TERPIDANA · 2 TAHUN) — Salah satu pelaku lapangan yang divonis PN Jakarta Utara. · foto: belum tersedia (placeholder berlabel)
- **Rahmat Kadir** (tokoh · TERPIDANA · 2 TAHUN) — Pelaku lapangan kedua yang divonis bersama Ronny. · foto: belum tersedia (placeholder berlabel)
- **Kelapa Gading, Jakarta Utara** (tempat) — Lokasi penyiraman dekat Masjid Al-Ihsan, subuh 11 April 2017. · foto: ada
- **Pengadilan Negeri Jakarta Utara** (tempat) — Tempat vonis Ronny & Rahmat (2020). · foto: belum tersedia (placeholder berlabel)
- **Rekaman CCTV & saksi** (bukti) — Bukti penyergapan motor berdua di lokasi subuh itu. · foto: belum tersedia (placeholder berlabel)
- **Putusan PN Jakarta Utara 2020** (bukti) — Vonis 2 tahun yang dikritik tidak sebanding tuntutan. · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:12

**Narasi VO**

Pukul 05.45 sepulang subuh, air keras menyambar wajah seorang penyidik KPK. Mata kirinya nyaris buta. Tersangkanya tertangkap dua tahun kemudian.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/novel-baswedan/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Kelapa Gading, Jakarta Utara) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · SUBUH ITU — 11 April 2017 · 05.45 — 00:12–00:29

**Narasi VO**

11 April 2017, pukul 05.45. Novel Baswedan pulang dari masjid dekat rumahnya di Kelapa Gading. Dua orang bermotor menyiramkan air keras ke wajahnya dan kabur. Novel dilarikan ke rumah sakit dengan luka berat di wajah dan mata.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/novel-baswedan/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Air keras menyambar.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · SINGAPURA — Mei 2017 — 00:29–00:42

**Narasi VO**

Novel diterbangkan ke Singapura untuk perawatan mata mendesak. Mata kirinya mengalami kerusakan berat menurut tim dokter. Publik bertanya: siapa yang ingin penyidik KPK ini buta?

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/novel-baswedan/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Berobat sejauh mata.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · DUA TAHUN GELAP — 2017 – 2019 — 00:42–01:00

**Narasi VO**

Dua tahun polisi memburu pelaku. Nama-nama anggota Polri disebut dalam spekulasi publik. Novel menuduh penyerangan terkait kasus-kasus besar yang ia tangani — tudingan yang belum pernah dibuktikan di sidang. Bulan Desember 2019, dua nama diamankan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/novel-baswedan/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Pemburu tanpa wajah.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · 2 TAHUN — Februari 2020 — 01:00–01:15

**Narasi VO**

Ronny Bugis dan Rahmat Kadir divonis masing-masing 2 tahun oleh PN Jakarta Utara. Tuntutan jaksa hanya 1 tahun — jauh di bawah luka permanen korban. Komisi III & aktivis menyebut putusan itu penghinaan terhadap keadilan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/novel-baswedan/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Vonis yang menghebohkan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · PEMESAN? — 2020 – kini — 01:15–01:34

**Narasi VO**

Novel kemudian menjadi ASN di BIN dan tetap bersuara untuk KPK. Siapa pemesan penyerangan ini tidak pernah masuk berkas pengadilan. Setiap kasus penyidik KPK diserang, nama Novel disebut pertama.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/novel-baswedan/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Yang belum diadili.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:34–01:52

**Narasi VO**

Ronny Bugis & Rahmat Kadir divonis masing-masing 2 tahun penjara (PN Jakarta Utara, 2020). Tuntutan jaksa yang hanya 1 tahun mendapat kritik luas dari publik dan DPR. Tidak ada putusan pengadilan yang menetapkan pemesan di balik penyerangan ini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/novel-baswedan/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:52–02:07

**Narasi VO**

Novel Baswedan pulih sebagian besar setelah operasi di Singapura dan Jakarta. Ia melanjutkan pengabdian di BIN dan tetap vokal soal pemberantasan korupsi. Pertanyaan pemesan air keras subuh itu tetap terbuka hingga hari ini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/novel-baswedan/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Mata kiri Novel.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi penyerangan, penangkapan & vonis 2 tahun. Wikipedia — Profil Novel & pengabdiannya di KPK/BIN. Kompas — Vonis 2 tahun Ronny Bugis & Rahmat Kadir.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi penyerangan, penangkapan & vonis 2 tahun (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Novel_Baswedan
- **Wikipedia** — Profil Novel & pengabdiannya di KPK/BIN (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Novel_Baswedan
- **Kompas** — Vonis 2 tahun Ronny Bugis & Rahmat Kadir (berita) · PN Jakarta Utara 2020
  https://www.kompas.com/
- **Detik** — Perawatan mata Novel di Singapura (berita) · pemulihan mata kiri
  https://news.detik.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 5 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py novel-baswedan` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/novel-baswedan/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±113 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±16 dtk — BAB · SUBUH ITU — Air keras menyambar.
- ±11 dtk — BAB · SINGAPURA — Berobat sejauh mata.
- ±16 dtk — BAB · DUA TAHUN GELAP — Pemburu tanpa wajah.
- ±16 dtk — BAB · 2 TAHUN — Vonis yang menghebohkan.
- ±13 dtk — BAB · PEMESAN? — Yang belum diadili.
- ±17 dtk — VONIS/JAWABAN — Pelaku lapangan: 2 tahun.
- ±15 dtk — SESUDAHNYA — Mata kiri Novel.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Pukul 05.45 sepulang subuh, air keras menyambar wajah seorang penyidik KPK. / Mata kirinya nyaris buta. / Tersangkanya tertangkap dua tahun kemudian.

**BAB · SUBUH ITU — Air keras menyambar.**

11 April 2017, pukul 05.45. / Novel Baswedan pulang dari masjid dekat rumahnya di Kelapa Gading. //
Dua orang bermotor menyiramkan air keras ke wajahnya dan kabur. //
Novel dilarikan ke rumah sakit dengan luka berat di wajah dan mata.

**BAB · SINGAPURA — Berobat sejauh mata.**

Novel diterbangkan ke Singapura untuk perawatan mata mendesak. //
Mata kirinya mengalami kerusakan berat menurut tim dokter. //
Publik bertanya: siapa yang ingin penyidik KPK ini buta?

**BAB · DUA TAHUN GELAP — Pemburu tanpa wajah.**

Dua tahun polisi memburu pelaku. / Nama-nama anggota Polri disebut dalam spekulasi publik. //
Novel menuduh penyerangan terkait kasus-kasus besar yang ia tangani — tudingan yang belum pernah dibuktikan di sidang. //
Bulan Desember 2019, dua nama diamankan.

**BAB · 2 TAHUN — Vonis yang menghebohkan.**

Ronny Bugis dan Rahmat Kadir divonis masing-masing 2 tahun oleh PN Jakarta Utara. //
Tuntutan jaksa hanya 1 tahun — jauh di bawah luka permanen korban. //
Komisi III & aktivis menyebut putusan itu penghinaan terhadap keadilan.

**BAB · PEMESAN? — Yang belum diadili.**

Novel kemudian menjadi ASN di BIN dan tetap bersuara untuk KPK. //
Siapa pemesan penyerangan ini tidak pernah masuk berkas pengadilan. //
Setiap kasus penyidik KPK diserang, nama Novel disebut pertama.

**VONIS/JAWABAN — Pelaku lapangan: 2 tahun.**

Ronny Bugis & Rahmat Kadir divonis masing-masing 2 tahun penjara (PN Jakarta Utara, 2020). //
Tuntutan jaksa yang hanya 1 tahun mendapat kritik luas dari publik dan DPR. //
Tidak ada putusan pengadilan yang menetapkan pemesan di balik penyerangan ini.

**SESUDAHNYA — Mata kiri Novel.**

Novel Baswedan pulih sebagian besar setelah operasi di Singapura dan Jakarta. //
Ia melanjutkan pengabdian di BIN dan tetap vokal soal pemberantasan korupsi. //
Pertanyaan pemesan air keras subuh itu tetap terbuka hingga hari ini.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Novel Baswedan
- Ronny Bugis
- Rahmat Kadir
- Kelapa Gading, Jakarta Utara
- Pengadilan Negeri Jakarta Utara
- Rekaman CCTV & saksi
- Putusan PN Jakarta Utara 2020
- ASN
- BIN
- DPR
- III
- KPK
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

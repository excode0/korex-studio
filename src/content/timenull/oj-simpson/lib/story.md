# O.J. SIMPSON — ABAD INI TIDAK AKAN MELUPAKAN SIDANGNYA
**Vertikal 9:16 | Durasi VO aktual ±152 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

O.J. Simpson — mantan bintang NFL — dituduh membunuh mantan isterinya Nicole Brown Simpson dan Ronald Goldman pada 12 Juni 1994. Pengejaran mobil berkecepatan rendah (17 Juni) ditonton 95 juta orang. Sidang pidana 1995 (‘the Trial of the Century’) membebaskannya; sidang perdata 1997 menyatakannya bertanggung jawab dan memerintahkan ganti rugi US$33,5 juta. Ia dipenjara 2008 atas perampokan tanda tangan (Nevada) dan meninggal 2024.

Pidana: dibebaskan oleh juri Los Angeles County (3 Okt 1995, ‘not guilty’). Perdata: dinyatakan bertanggung jawab 1997 dan diperintahkan membayar US$33,5 juta kepada keluarga korban. Simpson kemudian dipenjara 2008 atas perampokan memorabilia (perkara Nevada terpisah) dan meninggal 10 April 2024. Forum ini membedakan tegas hasil pidana vs perdata.

Peringatan konten: Pembunuhan dengan pisau. Tanpa foto TKP grafis.

Pertanyaan sentral yang dijawab narasi: Dua nyawa berakhir. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/oj-simpson/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **O.J. Simpson** (tokoh · TERDAKWA · DIBEBASKAN (PIDANA)) — Bintang NFL & aktor; dibebaskan pidana 1995, dinyatakan bertanggung jawab perdata 1997. · foto: ada
- **Nicole Brown Simpson** (tokoh · KORBAN) — Mantan isteri Simpson, ditemukan tewas 12 Jun 1994. · foto: ada
- **Ronald Goldman** (tokoh · KORBAN) — Pemuda 25 tahun yang tewas di samping Nicole. · foto: ada
- **Robert Kardashian** (tokoh · PENASIHAT HUKUM) — Pengacara & sahabat Simpson yang membawa koper misterius ke sidang. · foto: ada
- **Brentwood, Los Angeles** (tempat) — Kompleks apartemen Nicole tempat dua korban ditemukan. · foto: ada
- **Fasilitas Lintas Udara LAX / jalan tol LA** (tempat) — Rute pengejaran mobil ‘low-speed chase’ 17 Juni 1994. · foto: ada
- **Sarung tangan hitam** (bukti) — Barang bukti ikonik yang tidak muat di tangan Simpson di ruang sidang (‘If it doesn't fit...’). · foto: ada
- **Putusan perdata 1997** (bukti) — US$33,5 juta ganti rugi kepada keluarga Goldman & Brown. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:10

**Narasi VO**

Malam 12 Juni 1994, dua nyawa berakhir di Brentwood. Yang menjadi tersangka adalah bintang olahraga terbesar Amerika.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Brentwood, Los Angeles) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · BRENTWOOD — 12 Juni 1994 · malam — 00:10–00:32

**Narasi VO**

Malam 12 Juni 1994, Nicole Brown Simpson dan Ronald Goldman ditemukan tewas di luar apartemen Nicole di Brentwood. Enam hari kemudian limusin menunggu: Simpson menghilang, lalu muncul kabar ‘bunuh diri’. 17 Juni: pengejaran mobil lambat di tol Los Angeles ditonton 95 juta orang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua nyawa berakhir.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · PENGEJARAN — 17 Juni 1994 — 00:32–00:46

**Narasi VO**

Helikopter mengikuti Bronco putih Simpson melaju 56 km/jam di tol LA. Seluruh jaringan TV menayangkan langsung; final NBA pun tertunda tayangnya. Simpson menyerahkan diri di rumahnya di Brentwood.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Amerika berhenti menonton.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · SIDANG ABAD INI — Januari 1995 — 00:46–01:02

**Narasi VO**

Sidang pidana dibuka di Los Angeles — kamera di semua sudut ruang sidang. Jaksa menayangkan foto TKP dan DNA; pembela menyerang kredibilitas LAPD. Sarung tangan hitam menjadi simbol abad: tidak muat di tangan terdakwa.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: The Trial of the Century dimulai.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · BEBAS — 3 Oktober 1995 — 01:02–01:17

**Narasi VO**

Juri membebaskan Simpson dari kedua tuduhan pembunuhan. Di jalan, sebagian Amerika merayakan; keluarga korban meneteskan air mata. Keputusan pidana itu final — tidak ada banding jaksa di AS untuk bebas.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Not guilty.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · PERDATA — Februari 1997 — 01:17–01:32

**Narasi VO**

Sidang perdata keluarga korban di Santa Monica: juri menyatakan Simpson bertanggung jawab. Ia diperintahkan membayar US$33,5 juta. Dua pengadilan, dua jawaban — keduanya resmi di mata hukum AS.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Bertanggung jawab.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. BAB · SESUDAHNYA — 2008 – 2024 — 01:32–01:49

**Narasi VO**

2008 Simpson dipenjara di Nevada atas perampokan memorabilia bersenjata. Ia bebas bersyarat 2017 dan tinggal di Las Vegas. 10 April 2024: O.J. Simpson meninggal usia 76 tahun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Penjara & akhir hidup.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:49–02:14

**Narasi VO**

Pengadilan pidana Los Angeles membebaskan O.J. Simpson (3 Okt 1995). Pengadilan perdata menyatakannya bertanggung jawab dan memerintahkan US$33,5 juta (1997). Keduanya adalah putusan resmi Amerika — pembebasan pidana bukan berarti dinyatakan tidak bertanggung jawab secara perdata.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 02:14–02:32

**Narasi VO**

Sidang 24/7 melahirkan industri courtroom-TV modern di AS dan seluruh dunia. Keluarga Goldman mendirikan yayasan keadilan korban dan terus memburu aset Simpson. O.J. Simpson meninggal 2024 — tanpa pernah dihukum pidana atas kematian Nicole & Ronald.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/oj-simpson/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Sidang yang mengubah TV.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi sidang pidana 1995. Wikipedia — Profil Simpson, vonis perdata & wafat 2024. BBC News — Pembebasan Simpson 3 Oktober 1995.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi sidang pidana 1995 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Murder_trial_of_O._J._Simpson
- **Wikipedia** — Profil Simpson, vonis perdata & wafat 2024 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/O._J._Simpson
- **BBC News** — Pembebasan Simpson 3 Oktober 1995 (berita) · vonis pidana
  https://www.bbc.com/news
- **New York Times** — Tanggung jawab perdata US$33,5 juta (1997) (berita) · putusan perdata Santa Monica
  https://www.nytimes.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 0 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py oj-simpson` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/oj-simpson/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±123 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±19 dtk — BAB · BRENTWOOD — Dua nyawa berakhir.
- ±12 dtk — BAB · PENGEJARAN — Amerika berhenti menonton.
- ±15 dtk — BAB · SIDANG ABAD INI — The Trial of the Century dimulai.
- ±13 dtk — BAB · BEBAS — Not guilty.
- ±12 dtk — BAB · PERDATA — Bertanggung jawab.
- ±12 dtk — BAB · SESUDAHNYA — Penjara & akhir hidup.
- ±16 dtk — VONIS/JAWABAN — Pidana: bebas. Perdata: bertanggung jawab.
- ±16 dtk — SESUDAHNYA — Sidang yang mengubah TV.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Malam 12 Juni 1994, dua nyawa berakhir di Brentwood. / Yang menjadi tersangka adalah bintang olahraga terbesar Amerika.

**BAB · BRENTWOOD — Dua nyawa berakhir.**

Malam 12 Juni 1994, Nicole Brown Simpson dan Ronald Goldman ditemukan tewas di luar apartemen Nicole di Brentwood. //
Enam hari kemudian limusin menunggu: Simpson menghilang, lalu muncul kabar ‘bunuh diri’. //
17 Juni: pengejaran mobil lambat di tol Los Angeles ditonton 95 juta orang.

**BAB · PENGEJARAN — Amerika berhenti menonton.**

Helikopter mengikuti Bronco putih Simpson melaju 56 km/jam di tol LA. //
Seluruh jaringan TV menayangkan langsung; final NBA pun tertunda tayangnya. //
Simpson menyerahkan diri di rumahnya di Brentwood.

**BAB · SIDANG ABAD INI — The Trial of the Century dimulai.**

Sidang pidana dibuka di Los Angeles — kamera di semua sudut ruang sidang. //
Jaksa menayangkan foto TKP dan DNA; pembela menyerang kredibilitas LAPD. //
Sarung tangan hitam menjadi simbol abad: tidak muat di tangan terdakwa.

**BAB · BEBAS — Not guilty.**

Juri membebaskan Simpson dari kedua tuduhan pembunuhan. //
Di jalan, sebagian Amerika merayakan; keluarga korban meneteskan air mata. //
Keputusan pidana itu final — tidak ada banding jaksa di AS untuk bebas.

**BAB · PERDATA — Bertanggung jawab.**

Sidang perdata keluarga korban di Santa Monica: juri menyatakan Simpson bertanggung jawab. //
Ia diperintahkan membayar US$33,5 juta. //
Dua pengadilan, dua jawaban — keduanya resmi di mata hukum AS.

**BAB · SESUDAHNYA — Penjara & akhir hidup.**

2008 Simpson dipenjara di Nevada atas perampokan memorabilia bersenjata. //
Ia bebas bersyarat 2017 dan tinggal di Las Vegas. //
10 April 2024: O.J. / Simpson meninggal usia 76 tahun.

**VONIS/JAWABAN — Pidana: bebas. Perdata: bertanggung jawab.**

Pengadilan pidana Los Angeles membebaskan O.J. / Simpson (3 Okt 1995). //
Pengadilan perdata menyatakannya bertanggung jawab dan memerintahkan US$33,5 juta (1997). //
Keduanya adalah putusan resmi Amerika — pembebasan pidana bukan berarti dinyatakan tidak bertanggung jawab secara perdata.

**SESUDAHNYA — Sidang yang mengubah TV.**

Sidang 24/7 melahirkan industri courtroom-TV modern di AS dan seluruh dunia. //
Keluarga Goldman mendirikan yayasan keadilan korban dan terus memburu aset Simpson. //
O.J. / Simpson meninggal 2024 — tanpa pernah dihukum pidana atas kematian Nicole & Ronald.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- O.J. Simpson
- Nicole Brown Simpson
- Ronald Goldman
- Robert Kardashian
- Brentwood, Los Angeles
- Fasilitas Lintas Udara LAX / jalan tol LA
- Sarung tangan hitam
- Putusan perdata 1997
- AS
- DNA
- LA
- LAPD
- NBA
- TKP
- TV
- US
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

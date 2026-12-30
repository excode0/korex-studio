# EL CHAPO — PRIA YANG KABUR DARI PENJARA DUA KALI
**Vertikal 9:16 | Durasi VO aktual ±123 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Joaquín ‘El Chapo’ Guzmán memimpin Kartel Sinaloa, salah satu jaringan narkotika terbesar dunia. Ia kabur dua kali dari penjara Meksiko (2001 & 2015 — terowongan 1,5 km dari sel ke rumah kosong). Ditangkap kembali Januari 2016, ia diekstradisi ke AS (2017) dan divonis seumur hidup tanpa parole di Brooklyn (2019). Ia menjalani hukuman di ADX Florence.

Joaquín Guzmán Loera divonis seumur hidup tanpa parole oleh pengadilan federal Brooklyn, AS (2019), setelah kabur dua kali dari penjara Meksiko (2001 melalui keranjang cucian; 2015 melalui terowongan 1,5 km) dan ditangkap kembali Januari 2016. Ia kini di penjara supermax ADX Florence, AS.

Peringatan konten: Kejahatan terorganisir & pembunuhan kartel. Tanpa detail kekerasan.

Pertanyaan sentral yang dijawab narasi: Kabur pertama. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/el-chapo-sinaloa/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Joaquín ‘El Chapo’ Guzmán** (tokoh · TERPIDANA · SEUMUR HIDUP AS) — Pemimpin Kartel Sinaloa; divonis seumur hidup 2019 di Brooklyn. · foto: ada
- **Emma Coronel Aispuro** (tokoh · ISTERI · TERPIDANA TERPISAH) — Isteri Guzmán yang divonis 3 tahun AS (2021) atas peran dalam kartel. · foto: belum tersedia (placeholder berlabel)
- **Terowongan Almoloya, Meksiko** (tempat) — Jalur kabur kedua El Chapo (2015) sepanjang 1,5 km. · foto: ada
- **Pengadilan Federal Brooklyn, AS** (tempat) — Tempat vonis seumur hidup dijatuhkan (2019). · foto: ada
- **Terowongan kabur 2015** (bukti) — Terowongan berlitang dari sel ke rumah seberang penjara. · foto: ada
- **Vonis seumur hidup Brooklyn 2019** (bukti) — Putusan pengadilan federal AS atas dakwaan narkotika & kekerasan. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:10

**Narasi VO**

Ia kabur dari penjara supermax Meksiko lewat terowongan berventilasi dan keranjang cucian. Amerika menangkapnya — dan pengadilannya menjadi tontonan global.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/el-chapo-sinaloa/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Terowongan Almoloya, Meksiko) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · KERANJANG CUCIAN — 19 Januari 2001 — 00:10–00:29

**Narasi VO**

19 Januari 2001, El Chapo kabur dari penjara La Palma, Meksiko — disembunyikan di keranjang cucian kotor menurut penyidikan. Ia menjadi buronan paling dicari di dunia selama 14 tahun berikutnya. Kartel Sinaloa tumbuh menjadi kerajaan kokain lintas benua.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/el-chapo-sinaloa/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kabur pertama.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · TEROWONGAN ITU — 11 Juli 2015 — 00:29–00:48

**Narasi VO**

11 Juli 2015 Guzmán kabur lagi — lewat terowongan 1,5 kilometer dari selnya ke rumah kosong di Almoloya. Terowongan itu berventilasi, berrel, dan berlistrik menurut pemerintah Meksiko. Seluruh dunia gempar: penjara supermax pun bisa ditembus.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/el-chapo-sinaloa/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kabur dari supermax.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · DITANGKAP LAGI — 8 Januari 2016 — 00:48–01:08

**Narasi VO**

8 Januari 2016, marinir Meksiko menangkapnya kembali di Los Mochis, Sinaloa, setelah baku tembak. Ia ditempatkan di penjara Cefereso No. 1 — lalu diekstradisi ke AS pada Januari 2017. Untuk pertama kalinya ia menghadapi pengadilan yang tidak bisa ia beli.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/el-chapo-sinaloa/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Los Mochis.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · BROOKLYN — Februari – Juli 2019 — 01:08–01:24

**Narasi VO**

Sidang di Brooklyn berlangsung berbulan-bulan dengan saksi-saksi kartel yang membongkar operasinya. Juli 2019 hakim menjatuhkan seumur hidup tanpa parole. El Chapo menjalani hukuman di ADX Florence, Colorado, AS.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/el-chapo-sinaloa/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Seumur hidup tanpa parole.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. PUTUSAN —  — 01:24–01:44

**Narasi VO**

Joaquín Guzmán Loera divonis seumur hidup tanpa parole oleh pengadilan federal Brooklyn (2019). Ia diekstradisi dari Meksiko (2017) setelah dua kali kabur dari penjara Meksiko. Hukumannya dijalani di penjara supermax ADX Florence, Colorado.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/el-chapo-sinaloa/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 07. SESUDAHNYA —  — 01:44–02:02

**Narasi VO**

Sinaloa terpecah pasca-Guzmán; fentanil menggantikan kokain sebagai komoditas perang baru. Isterinya Emma Coronel divonis 3 tahun di AS (2021) dalam perkara terpisah. Terowongan Almoloya kini menjadi situs wisata gelap — dan pelajaran keamanan penjara Meksiko.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/el-chapo-sinaloa/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Kartel tidak mati bersamanya.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 08. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Profil El Chapo, dua kabur & vonis Brooklyn 2019. BBC News — Vonis seumur hidup El Chapo — pengadilan Brooklyn. Reuters — Kabur terowongan Altiplano 2015 — galeri foto Reuters.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Profil El Chapo, dua kabur & vonis Brooklyn 2019 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Joaqu%C3%ADn_Guzm%C3%A1n_Loera
- **BBC News** — Vonis seumur hidup El Chapo — pengadilan Brooklyn (berita) · Juli 2019
  https://www.bbc.com/news
- **Reuters** — Kabur terowongan Altiplano 2015 — galeri foto Reuters (berita) · 1,5 km Almoloya
  https://www.reuters.com/news/picture/el-chapos-escape-tunnel-idJPRTX1KJZ6
- **DOJ AS** — Ekstradisi Guzmán ke AS (siaran pers DOJ, 19 Jan 2017) (resmi) · penyerahan dari Meksiko
  https://www.justice.gov/archives/opa/pr/joaquin-el-chapo-guzman-loera-extradited-united-states

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py el-chapo-sinaloa` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/el-chapo-sinaloa/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±103 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±17 dtk — BAB · KERANJANG CUCIAN — Kabur pertama.
- ±16 dtk — BAB · TEROWONGAN ITU — Kabur dari supermax.
- ±18 dtk — BAB · DITANGKAP LAGI — Los Mochis.
- ±12 dtk — BAB · BROOKLYN — Seumur hidup tanpa parole.
- ±15 dtk — VONIS/JAWABAN — Seumur hidup tanpa parole (AS).
- ±16 dtk — SESUDAHNYA — Kartel tidak mati bersamanya.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Ia kabur dari penjara supermax Meksiko lewat terowongan berventilasi dan keranjang cucian. / Amerika menangkapnya — dan pengadilannya menjadi tontonan global.

**BAB · KERANJANG CUCIAN — Kabur pertama.**

19 Januari 2001, El Chapo kabur dari penjara La Palma, Meksiko — disembunyikan di keranjang cucian kotor menurut penyidikan. //
Ia menjadi buronan paling dicari di dunia selama 14 tahun berikutnya. //
Kartel Sinaloa tumbuh menjadi kerajaan kokain lintas benua.

**BAB · TEROWONGAN ITU — Kabur dari supermax.**

11 Juli 2015 Guzmán kabur lagi — lewat terowongan 1,5 kilometer dari selnya ke rumah kosong di Almoloya. //
Terowongan itu berventilasi, berrel, dan berlistrik menurut pemerintah Meksiko. //
Seluruh dunia gempar: penjara supermax pun bisa ditembus.

**BAB · DITANGKAP LAGI — Los Mochis.**

8 Januari 2016, marinir Meksiko menangkapnya kembali di Los Mochis, Sinaloa, setelah baku tembak. //
Ia ditempatkan di penjara Cefereso No. / 1 — lalu diekstradisi ke AS pada Januari 2017. //
Untuk pertama kalinya ia menghadapi pengadilan yang tidak bisa ia beli.

**BAB · BROOKLYN — Seumur hidup tanpa parole.**

Sidang di Brooklyn berlangsung berbulan-bulan dengan saksi-saksi kartel yang membongkar operasinya. //
Juli 2019 hakim menjatuhkan seumur hidup tanpa parole. //
El Chapo menjalani hukuman di ADX Florence, Colorado, AS.

**VONIS/JAWABAN — Seumur hidup tanpa parole (AS).**

Joaquín Guzmán Loera divonis seumur hidup tanpa parole oleh pengadilan federal Brooklyn (2019). //
Ia diekstradisi dari Meksiko (2017) setelah dua kali kabur dari penjara Meksiko. //
Hukumannya dijalani di penjara supermax ADX Florence, Colorado.

**SESUDAHNYA — Kartel tidak mati bersamanya.**

Sinaloa terpecah pasca-Guzmán; fentanil menggantikan kokain sebagai komoditas perang baru. //
Isterinya Emma Coronel divonis 3 tahun di AS (2021) dalam perkara terpisah. //
Terowongan Almoloya kini menjadi situs wisata gelap — dan pelajaran keamanan penjara Meksiko.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Joaquín ‘El Chapo’ Guzmán
- Emma Coronel Aispuro
- Terowongan Almoloya, Meksiko
- Pengadilan Federal Brooklyn, AS
- Terowongan kabur 2015
- Vonis seumur hidup Brooklyn 2019
- ADX
- AS
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

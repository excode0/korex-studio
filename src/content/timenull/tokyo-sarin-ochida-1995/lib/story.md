# TOKYO SARIN — GAS SARAF DI KERETA BAWAH TANAH
**Vertikal 9:16 | Durasi VO aktual ±138 detik (voice senja) | Status: historis**

## Ringkasan editorial

Anggota sekte Aum Shinrikyo melepaskan gas sarin di lima kereta Tokyo Metro pada jam sibuk pagi 20 Maret 1995, menewaskan 13 orang dan melukai ribuan (gejala dari ringan hingga berat). Pemimpin sekte Shoko Asahara dan enam pengikut senior dieksekusi di Jepang pada 6 Juli 2018. Serangan itu adalah serangan kimia terburuk terhadap warga sipil dalam sejarah modern.

13 orang tewas (angka resmi Jepang 13; satu korban meninggal kemudian menurut beberapa hitungan memorial) dan ribuan terluka. Pemimpin Aum Shoko Asahara divonis mati dan dieksekusi bersama 6 pengikut senior pada 6 Juli 2018. Puluhan anggota Aum divonis penjara/mati dalam rangkaian sidang terpisah di Jepang.

Peringatan konten: Serangan senjata kimia. Tanpa detail agen saraf.

Pertanyaan sentral yang dijawab narasi: Lima tusukan, lima kereta. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/tokyo-sarin-ochida-1995/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Shoko Asahara** (tokoh · TERPIDANA MATI · DIEKSEKUSI 2018) — Pemimpin Aum Shinrikyo; dieksekusi 6 Juli 2018 di Jepang. · foto: ada
- **Yasuo Hayashi dkk. (eksekutor kereta)** (tokoh · TERPIDANA ANGGOTA AUM) — Anggota yang menaruh kantong sarin di lima kereta menurut vonis Jepang. · foto: belum tersedia (placeholder berlabel)
- **Tokyo Metro (jalur Chiyoda dkk.)** (tempat) — Lima kereta tempat sarin dilepaskan pada jam sibuk. · foto: ada
- **Tokyo Detention Center** (tempat) — Tempat Asahara dieksekusi 2018. · foto: ada
- **Kantong plastik berisi sarin** (bukti) — Perangkat sederhana yang ditusuk payung di lantai kereta. · foto: ada
- **Vonis mati Asahara & eksekutif Aum** (bukti) — Rangkaian putusan pengadilan Jepang 1996–2018. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:12

**Narasi VO**

Pagi 20 Maret 1995, kantong plastik berisi cairan bening ditusuk payung di lima kereta Tokyo. Penumpang mulai sesak napas dalam perjalanan ke stasiun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/tokyo-sarin-ochida-1995/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Tokyo Metro (jalur Chiyoda dkk.)) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: soft impact.

### 02. BAB · KERETA ITU — 20 Maret 1995 · pagi — 00:12–00:30

**Narasi VO**

Pagi 20 Maret 1995, anggota Aum Shinrikyo menaiki lima kereta Tokyo Metro pada jam sibuk. Mereka menusuk kantong plastik berisi sarin di lantai kereta dan kabur di stasiun berikutnya. Penumpang mulai batuk, muntah, dan sesak napas dalam perjalanan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/tokyo-sarin-ochida-1995/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Lima tusukan, lima kereta.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 03. BAB · 13 TEWAS — 21 Maret 1995 — 00:30–00:46

**Narasi VO**

13 orang tewas pada hari serangan (12 saat itu, 1 kemudian); ribuan lainnya mencari perawatan rumah sakit. Pemerintah Jepang menyebutnya serangan kimia terbesar terhadap warga sipil. Polisi menggerebek markas Aum di Kamikuishiki.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/tokyo-sarin-ochida-1995/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Korban berjatuhan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 04. BAB · ASAHARA DITANGKAP — 1995 – 1996 — 00:46–01:05

**Narasi VO**

Mei 1995 Shoko Asahara ditemukan bersembunyi di plafon markas Aum dan ditangkap. Ia didakwa memimpin serangan sarin dan pembunuhan lain termasuk Matsumoto (1994). Sidang maratonnya berlangsung bertahun-tahun di pengadilan Tokyo.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/tokyo-sarin-ochida-1995/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Guru sekte di dalam dinding.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 05. BAB · EKSEKUSI MASSAL — 6 Juli 2018 — 01:05–01:24

**Narasi VO**

6 Juli 2018 Asahara dan enam eksekutif senior Aum dieksekusi di penjara Tokyo & daerah lain. Jepang mengakhiri bab hukuman mati Aum setelah 23 tahun proses hukum. Para korban gas sarin menolak perayaan — mereka menuntut ingatan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/tokyo-sarin-ochida-1995/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Tujuh dieksekusi sehari.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: paper slide.

### 06. BAB · KASUMIGASEKI — 1995 – kini — 01:24–01:41

**Narasi VO**

Stasiun Kasumigaseki & jalur kereta yang diserang kini memasang penanda peringatan kecil. Setiap 20 Maret keluarga korban berziarah ke stasiun-stasiun itu. Jepang memperketat pengawasan sekte & senjata kimia sejak 1995.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/tokyo-sarin-ochida-1995/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Stasiun yang mengingat.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:41–02:03

**Narasi VO**

Pemimpin Aum Shoko Asahara divonis mati atas serangan sarin Tokyo dan dieksekusi 6 Juli 2018. Enam pengikut senior dieksekusi pada hari yang sama di penjara-penjara Jepang. Sebanyak 13 orang tewas dan ribuan terluka dalam serangan kereta bawah tanah 20 Maret 1995.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/tokyo-sarin-ochida-1995/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 02:03–02:17

**Narasi VO**

Jepang merevisi undang-undang pengawasan organisasi keagamaan pasca-Aum. Keluarga korban menolak narasi kemenangan eksekusi — mereka menuntut reformasi pencegahan. 20 Maret menjadi hari peringatan nasional anti-senjata kimia di Jepang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/tokyo-sarin-ochida-1995/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: 23 tahun menutup bab Aum.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `solemn-sad`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi serangan sarin & korban. Wikipedia — Profil Asahara & eksekusi 2018. BBC News — Eksekusi Asahara & enam eksekutif Aum (6 Juli 2018).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi serangan sarin & korban (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Tokyo_subway_sarin_attack
- **Wikipedia** — Profil Asahara & eksekusi 2018 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Shoko_Asahara
- **BBC News** — Eksekusi Asahara & enam eksekutif Aum (6 Juli 2018) (berita) · Tokyo Detention Center
  https://www.bbc.com/news
- **National Police Agency Japan** — Serangan sarin 20 Maret 1995 — ringkasan resmi Jepang (resmi) · 13 tewas, ribuan terluka
  https://www.npa.go.jp/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py tokyo-sarin-ochida-1995` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/tokyo-sarin-ochida-1995/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±113 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±10 dtk — PROLOG — Hook
- ±17 dtk — BAB · KERETA ITU — Lima tusukan, lima kereta.
- ±14 dtk — BAB · 13 TEWAS — Korban berjatuhan.
- ±13 dtk — BAB · ASAHARA DITANGKAP — Guru sekte di dalam dinding.
- ±16 dtk — BAB · EKSEKUSI MASSAL — Tujuh dieksekusi sehari.
- ±13 dtk — BAB · KASUMIGASEKI — Stasiun yang mengingat.
- ±18 dtk — VONIS/JAWABAN — Asahara & senior Aum dieksekusi (2018).
- ±12 dtk — SESUDAHNYA — 23 tahun menutup bab Aum.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Pagi 20 Maret 1995, kantong plastik berisi cairan bening ditusuk payung di lima kereta Tokyo. / Penumpang mulai sesak napas dalam perjalanan ke stasiun.

**BAB · KERETA ITU — Lima tusukan, lima kereta.**

Pagi 20 Maret 1995, anggota Aum Shinrikyo menaiki lima kereta Tokyo Metro pada jam sibuk. //
Mereka menusuk kantong plastik berisi sarin di lantai kereta dan kabur di stasiun berikutnya. //
Penumpang mulai batuk, muntah, dan sesak napas dalam perjalanan.

**BAB · 13 TEWAS — Korban berjatuhan.**

13 orang tewas pada hari serangan (12 saat itu, 1 kemudian); ribuan lainnya mencari perawatan rumah sakit. //
Pemerintah Jepang menyebutnya serangan kimia terbesar terhadap warga sipil. //
Polisi menggerebek markas Aum di Kamikuishiki.

**BAB · ASAHARA DITANGKAP — Guru sekte di dalam dinding.**

Mei 1995 Shoko Asahara ditemukan bersembunyi di plafon markas Aum dan ditangkap. //
Ia didakwa memimpin serangan sarin dan pembunuhan lain termasuk Matsumoto (1994). //
Sidang maratonnya berlangsung bertahun-tahun di pengadilan Tokyo.

**BAB · EKSEKUSI MASSAL — Tujuh dieksekusi sehari.**

6 Juli 2018 Asahara dan enam eksekutif senior Aum dieksekusi di penjara Tokyo & daerah lain. //
Jepang mengakhiri bab hukuman mati Aum setelah 23 tahun proses hukum. //
Para korban gas sarin menolak perayaan — mereka menuntut ingatan.

**BAB · KASUMIGASEKI — Stasiun yang mengingat.**

Stasiun Kasumigaseki & jalur kereta yang diserang kini memasang penanda peringatan kecil. //
Setiap 20 Maret keluarga korban berziarah ke stasiun-stasiun itu. //
Jepang memperketat pengawasan sekte & senjata kimia sejak 1995.

**VONIS/JAWABAN — Asahara & senior Aum dieksekusi (2018).**

Pemimpin Aum Shoko Asahara divonis mati atas serangan sarin Tokyo dan dieksekusi 6 Juli 2018. //
Enam pengikut senior dieksekusi pada hari yang sama di penjara-penjara Jepang. //
Sebanyak 13 orang tewas dan ribuan terluka dalam serangan kereta bawah tanah 20 Maret 1995.

**SESUDAHNYA — 23 tahun menutup bab Aum.**

Jepang merevisi undang-undang pengawasan organisasi keagamaan pasca-Aum. //
Keluarga korban menolak narasi kemenangan eksekusi — mereka menuntut reformasi pencegahan. //
20 Maret menjadi hari peringatan nasional anti-senjata kimia di Jepang.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Shoko Asahara
- Yasuo Hayashi dkk. (eksekutor kereta)
- Tokyo Metro (jalur Chiyoda dkk.)
- Tokyo Detention Center
- Kantong plastik berisi sarin
- Vonis mati Asahara & eksekutif Aum
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

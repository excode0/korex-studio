# ELIZABETH SMART — 9 BULAN YANG BERAKHIR KARENA DUA NAMA
**Vertikal 9:16 | Durasi VO aktual ±136 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Elizabeth Smart (14) diculik dari rumah keluarganya di Salt Lake City pada 5 Juni 2002 oleh Brian David Mitchell dan isterinya Wanda Barzee. Ia ditahan dan diserang selama sembilan bulan berpindah-pindah. 12 Maret 2003, pasangan di Sandy mengenali Mitchell dari tayangan America's Most Wanted dan melapor — Smart diselamatkan hidup. Mitchell divonis seumur hidup federal (2011); Barzee 15 tahun.

Brian David Mitchell divonis seumur hidup federal (2011) atas penculikan & penyerangan seksual Elizabeth Smart. Wanda Barzee divonis 15 tahun federal (2009). Smart ditemukan hidup 12 Maret 2003 di Sandy, Utah, setelah pasangan suami-istri mengenali Mitchell dari America's Most Wanted. Ia kemudian menjadi advokat korban penculikan internasional.

Peringatan konten: Penculikan & penyerangan seksual anak. Dinarasikan berpusat pada penyelamatan & advokasi.

Pertanyaan sentral yang dijawab narasi: Masuk lewat jendela. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/elizabeth-smart/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Elizabeth Smart** (tokoh · KORBAN SELAMAT · ADVOKAT) — Diselamatkan hidup 2003; kini advokat korban penculikan dunia. · foto: ada
- **Brian David Mitchell** (tokoh · TERPIDANA SEUMUR HIDUP FEDERAL) — Penculik Smart; divonis seumur hidup 2011. · foto: belum tersedia (placeholder berlabel)
- **Wanda Barzee** (tokoh · TERPIDANA · 15 TAHUN FEDERAL) — Isteri Mitchell yang turut menculik & menahan Smart. · foto: belum tersedia (placeholder berlabel)
- **Salt Lake City, Utah** (tempat) — Rumah keluarga Smart tempat Elizabeth diculik 5 Jun 2002. · foto: ada
- **Sandy, Utah** (tempat) — Kota tempat Smart ditemukan hidup 12 Maret 2003. · foto: ada
- **Tayangan America's Most Wanted** (bukti) — Segmen yang membuat saksi mengenali Mitchell (Mar 2003). · foto: ada
- **Vonis federal Mitchell 2011** (bukti) — Seumur hidup atas penculikan federal Smart. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:14

**Narasi VO**

Malam 5 Juni 2002, penculik bertopeng masuk kamarnya. Sembilan bulan kemudian, ia ditemukan berjalan di jalan — oleh orang yang menonton televisi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/elizabeth-smart/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Salt Lake City, Utah) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · KAMAR ITU — 5 Juni 2002 · dini hari — 00:14–00:32

**Narasi VO**

Dini hari 5 Juni 2002, pria bertopeng masuk rumah keluarga Smart di Salt Lake City dan menyandera Elizabeth (14) dengan pisau. Adiknya menyaksikan dari tempat tidur sebelah. Elizabeth dibawa keluar ke gunung — sembilan bulan penyanderaan dimulai.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/elizabeth-smart/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Masuk lewat jendela.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · HUJAN POSTER — 2002 — 00:32–00:49

**Narasi VO**

Poster wajah Elizabeth tersebar nasional; program berita kriminal menjadikannya wajah anak hilang paling dikenal. Polisi menyisir jejak Mitchell — termasuk sketsa saksi yang mirip dengan pria yang kelak tertangkap. Keluarga mendirikan yayasan pencarian.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/elizabeth-smart/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Amerika mencari Elizabeth.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · DIA DITEMUKAN — 12 Maret 2003 — 00:49–01:07

**Narasi VO**

12 Maret 2003, pasangan suami-istri di Sandy, Utah mengenali Mitchell & Barzee dari segmen America's Most Wanted. Mereka menelepon polisi; Elizabeth ditemukan hidup berjalan bersama keduanya. Setelah 280 hari, ia pulang ke keluarganya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/elizabeth-smart/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Televisi menyelamatkan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · VONIS FEDERAL — 2009 – 2011 — 01:07–01:22

**Narasi VO**

Wanda Barzee divonis 15 tahun penjara federal (2009). Brian Mitchell divonis seumur hidup (2011) atas penculikan & penyerangan federal. Elizabeth bersaksi di sidang Mitchell dengan suaranya sendiri.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/elizabeth-smart/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Seumur hidup Mitchell.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · SUARA ITU — 2003 – kini — 01:22–01:39

**Narasi VO**

Elizabeth Smart mendirikan yayasan korban penculikan dan berpidato di kongres banyak negara. Ia menulis memoar ‘My Story’ (2013) yang diterjemahkan luas. Namanya kini berarti: penyintas bisa berbicara, dan dunia mendengar.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/elizabeth-smart/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Advokat global.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:39–01:59

**Narasi VO**

Brian David Mitchell divonis seumur hidup penjara federal (2011) atas penculikan Elizabeth Smart. Wanda Barzee divonis 15 tahun federal (2009). Smart ditemukan hidup setelah 280 hari — diselamatkan karena saksi mengenali penculiknya dari televisi.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/elizabeth-smart/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:59–02:15

**Narasi VO**

Elizabeth Smart menjadi advokat undang-undang anak hilang di banyak parlemen dunia. Nama Mitchell & Barzee hidup sebagai terpidana federal; Smart hidup sebagai penyintas yang bersuara. Poster wajahnya kini dipajang yang terbalik: simbol bahwa anak hilang bisa pulang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/elizabeth-smart/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: 9 bulan, seumur advokasi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi penculikan 2002, penyelamatan 2003 & vonis Mitchell. Wikipedia — Profil Mitchell & vonis seumur hidup federal. FBI Salt Lake City — Vonis seumur hidup Mitchell (2011) — siaran pers FBI/Jaksa Utah.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi penculikan 2002, penyelamatan 2003 & vonis Mitchell (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Elizabeth_Smart
- **Wikipedia** — Profil Mitchell & vonis seumur hidup federal (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Brian_David_Mitchell
- **FBI Salt Lake City** — Vonis seumur hidup Mitchell (2011) — siaran pers FBI/Jaksa Utah (resmi) · penculikan federal
  https://www.fbi.gov/saltlakecity/press-releases/2011/slc052511a.htm
- **BBC News** — Penemuan Smart hidup 12 Maret 2003 (berita) · Sandy, Utah
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 2 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py elizabeth-smart` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/elizabeth-smart/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±116 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±14 dtk — PROLOG — Hook
- ±16 dtk — BAB · KAMAR ITU — Masuk lewat jendela.
- ±15 dtk — BAB · HUJAN POSTER — Amerika mencari Elizabeth.
- ±15 dtk — BAB · DIA DITEMUKAN — Televisi menyelamatkan.
- ±12 dtk — BAB · VONIS FEDERAL — Seumur hidup Mitchell.
- ±13 dtk — BAB · SUARA ITU — Advokat global.
- ±15 dtk — VONIS/JAWABAN — Mitchell seumur hidup federal.
- ±16 dtk — SESUDAHNYA — 9 bulan, seumur advokasi.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Malam 5 Juni 2002, penculik bertopeng masuk kamarnya. / Sembilan bulan kemudian, ia ditemukan berjalan di jalan — oleh orang yang menonton televisi.

**BAB · KAMAR ITU — Masuk lewat jendela.**

Dini hari 5 Juni 2002, pria bertopeng masuk rumah keluarga Smart di Salt Lake City dan menyandera Elizabeth (14) dengan pisau. //
Adiknya menyaksikan dari tempat tidur sebelah. //
Elizabeth dibawa keluar ke gunung — sembilan bulan penyanderaan dimulai.

**BAB · HUJAN POSTER — Amerika mencari Elizabeth.**

Poster wajah Elizabeth tersebar nasional; program berita kriminal menjadikannya wajah anak hilang paling dikenal. //
Polisi menyisir jejak Mitchell — termasuk sketsa saksi yang mirip dengan pria yang kelak tertangkap. //
Keluarga mendirikan yayasan pencarian.

**BAB · DIA DITEMUKAN — Televisi menyelamatkan.**

12 Maret 2003, pasangan suami-istri di Sandy, Utah mengenali Mitchell & Barzee dari segmen America's Most Wanted. //
Mereka menelepon polisi; Elizabeth ditemukan hidup berjalan bersama keduanya. //
Setelah 280 hari, ia pulang ke keluarganya.

**BAB · VONIS FEDERAL — Seumur hidup Mitchell.**

Wanda Barzee divonis 15 tahun penjara federal (2009). //
Brian Mitchell divonis seumur hidup (2011) atas penculikan & penyerangan federal. //
Elizabeth bersaksi di sidang Mitchell dengan suaranya sendiri.

**BAB · SUARA ITU — Advokat global.**

Elizabeth Smart mendirikan yayasan korban penculikan dan berpidato di kongres banyak negara. //
Ia menulis memoar ‘My Story’ (2013) yang diterjemahkan luas. //
Namanya kini berarti: penyintas bisa berbicara, dan dunia mendengar.

**VONIS/JAWABAN — Mitchell seumur hidup federal.**

Brian David Mitchell divonis seumur hidup penjara federal (2011) atas penculikan Elizabeth Smart. //
Wanda Barzee divonis 15 tahun federal (2009). //
Smart ditemukan hidup setelah 280 hari — diselamatkan karena saksi mengenali penculiknya dari televisi.

**SESUDAHNYA — 9 bulan, seumur advokasi.**

Elizabeth Smart menjadi advokat undang-undang anak hilang di banyak parlemen dunia. //
Nama Mitchell & Barzee hidup sebagai terpidana federal; Smart hidup sebagai penyintas yang bersuara. //
Poster wajahnya kini dipajang yang terbalik: simbol bahwa anak hilang bisa pulang.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Elizabeth Smart
- Brian David Mitchell
- Wanda Barzee
- Salt Lake City, Utah
- Sandy, Utah
- Tayangan America's Most Wanted
- Vonis federal Mitchell 2011
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

# GABBY PETITO — VAN DI TAMAN NASIONAL TERAKHIR
**Vertikal 9:16 | Durasi VO aktual ±131 detik (voice senja) | Status: historis**

## Ringkasan editorial

Gabrielle ‘Gabby’ Petito (22) bepergian dengan tunangan Brian Laundrie dalam perjalanan van-life melintasi taman nasional AS pada musim panas 2021. 12 Agustus, polisi menghentikan mereka di Moab, Utah setelah laporan ‘insiden domestik’ (bodycam viral). Terakhir terlihat hidup 27 Agustus di Wyoming. Jasad Petito ditemukan 19 September dekat Grand Teton; FBI menyimpulkan ia dibunuh dan Laundrie adalah pelakunya (catatan dalam notebook-nya). Laundrie ditemukan tewas bunuh diri 20 Oktober di Florida.

FBI menyimpulkan Brian Laundrie membunuh Gabby Petito (tulisan dalam notebook Laundrie yang ditemukan di lokasi jasadnya, menurut FBI). Laundrie tewas bunuh diri (ditemukan 20 Okt 2021, di Florida) dan tidak pernah didakwa atas pembunuhan Petito. Kasus ini ditutup secara investigasi tanpa vonis pengadilan terhadap Laundrie.

Peringatan konten: Pembunuhan dalam hubungan intim. Tanpa foto TKP.

Pertanyaan sentral yang dijawab narasi: Pinggir jalan Moab. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/gabby-petito/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Gabrielle ‘Gabby’ Petito** (tokoh · KORBAN · 22 TAHUN) — Vlogger van-life yang dibunuh Agustus 2021 di Wyoming. · foto: belum tersedia (placeholder berlabel)
- **Brian Laundrie** (tokoh · PELAKU MENURUT FBI · TEWAS 2021) — Tunangan Petito; FBI menyimpulkannya sebagai pelaku. Tewas bunuh diri Okt 2021. · foto: belum tersedia (placeholder berlabel)
- **Grand Teton National Park, Wyoming** (tempat) — Lokasi jasad Petito ditemukan 19 September 2021. · foto: ada
- **Moab, Utah** (tempat) — Lokasi stop bodycam 12 Agustus 2021 — rekaman yang viral. · foto: ada
- **Bodycam Moab 12 Agu 2021** (bukti) — Rekaman polisi yang mendokumentasikan ‘insiden domestik’ pasangan. · foto: belum tersedia (placeholder berlabel)
- **Notebook Laundrie** (bukti) — Tulisan pengakuan yang ditemukan FBI di lokasi jasad Laundrie. · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:10

**Narasi VO**

Van putihnya terlihat di Grand Teton. Rekaman bodycam polisi memperlihatkan perempuan menangis di pinggir jalan Utah. Seminggu kemudian ia hilang selamanya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/gabby-petito/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Grand Teton National Park, Wyoming) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · BODYcam — 12 Agustus 2021 — 00:10–00:30

**Narasi VO**

12 Agustus 2021, polisi Moab, Utah menghentikan van Petito-Laundrie setelah laporan saksi soal ‘insiden domestik’. Bodycam memperlihatkan Gabby menangis; polisi memisahkan pasangan semalam dan membiarkan mereka pergi. Rekaman itu kini ditonton jutaan orang sebagai tanda yang terlewat.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/gabby-petito/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Pinggir jalan Moab.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · KONTAK TERAKHIR — 27 Agustus 2021 — 00:30–00:45

**Narasi VO**

27 Agustus adalah komunikasi terakhir yang terkonfirmasi dari Gabby kepada keluarga. Laundrie kembali ke Florida awal September dengan van Gabby — tanpanya. Keluarga melapor hilang 11 September.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/gabby-petito/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Wyoming, terpisah.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · TETON — 19 September 2021 — 00:45–01:01

**Narasi VO**

19 September 2021 jasad Petito ditemukan di dekat Grand Teton National Park, Wyoming. Otopsi menyimpulkan kematian akibat pembunuhan (pencekikan menurut laporan akhir). Pencarian nasional berubah menjadi pengungkapan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/gabby-petito/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Ditemukan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · LAUNDRIE TEWAS — 20 Oktober 2021 — 01:01–01:19

**Narasi VO**

20 Oktober 2021 jasad Brian Laundrie ditemukan di taman Florida dengan luka tembak bunuh diri menurut otopsi. FBI kemudian merilis isi notebook-nya yang mengimplikasikan tanggung jawab atas kematian Gabby. Kasus ditutup investigasi tanpa sidang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/gabby-petito/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Bunuh diri di Florida.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · UNDANG GABBY — 2021 – kini — 01:19–01:37

**Narasi VO**

Kongres & negara bagian memperkenalkan rancangan ‘Gabby Petito Act’ soal pelatihan insiden domestik kepolisian. Keluarga mendirikan yayasan bantuan korban hubungan beracun. Van putih itu kini menjadi monumen digital jutaan perempuan yang tidak tertolong bodycam.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/gabby-petito/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Hukum untuk yang ditinggalkan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:37–01:55

**Narasi VO**

FBI menyimpulkan Brian Laundrie bertanggung jawab atas kematian Gabby Petito (notebook & bukti lokasi). Laundrie tewas bunuh diri pada Oktober 2021 dan tidak pernah didakwa atas pembunuhan itu. Tidak ada putusan pengadilan terhadap siapa pun dalam kasus ini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/gabby-petito/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:55–02:10

**Narasi VO**

Yayasan Gabby Petito menyediakan bantuan korban kekerasan domestik lintas negara bagian. Kepolisian AS merevisi pelatihan ‘insiden domestik’ pasca-bodycam Moab. Perjalanannya yang seharusnya menjadi album kebahagiaan menjadi kurikulum nasional.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/gabby-petito/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Untuk Gabby yang menangis di Moab.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi perjalanan, bodycam Moab & penemuan jasad. Wikipedia — Profil Laundrie & kesimpulan FBI. FBI Denver — Kesimpulan FBI atas peran Laundrie (notebook).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi perjalanan, bodycam Moab & penemuan jasad (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Gabby_Petito
- **Wikipedia** — Profil Laundrie & kesimpulan FBI (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Brian_Laundrie
- **FBI Denver** — Kesimpulan FBI atas peran Laundrie (notebook) (resmi) · Januari 2022
  https://www.fbi.gov/
- **Teton County Coroner via AP** — Otopsi: kematian Petito = pembunuhan (berita) · September 2021
  https://apnews.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 4 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py gabby-petito` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/gabby-petito/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±108 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±16 dtk — BAB · BODYcam — Pinggir jalan Moab.
- ±12 dtk — BAB · KONTAK TERAKHIR — Wyoming, terpisah.
- ±12 dtk — BAB · TETON — Ditemukan.
- ±15 dtk — BAB · LAUNDRIE TEWAS — Bunuh diri di Florida.
- ±15 dtk — BAB · UNDANG GABBY — Hukum untuk yang ditinggalkan.
- ±17 dtk — VONIS/JAWABAN — FBI: Laundrie pelakunya. Tanpa vonis.
- ±12 dtk — SESUDAHNYA — Untuk Gabby yang menangis di Moab.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Van putihnya terlihat di Grand Teton. / Rekaman bodycam polisi memperlihatkan perempuan menangis di pinggir jalan Utah. / Seminggu kemudian ia hilang selamanya.

**BAB · BODYcam — Pinggir jalan Moab.**

12 Agustus 2021, polisi Moab, Utah menghentikan van Petito-Laundrie setelah laporan saksi soal ‘insiden domestik’. //
Bodycam memperlihatkan Gabby menangis; polisi memisahkan pasangan semalam dan membiarkan mereka pergi. //
Rekaman itu kini ditonton jutaan orang sebagai tanda yang terlewat.

**BAB · KONTAK TERAKHIR — Wyoming, terpisah.**

27 Agustus adalah komunikasi terakhir yang terkonfirmasi dari Gabby kepada keluarga. //
Laundrie kembali ke Florida awal September dengan van Gabby — tanpanya. //
Keluarga melapor hilang 11 September.

**BAB · TETON — Ditemukan.**

19 September 2021 jasad Petito ditemukan di dekat Grand Teton National Park, Wyoming. //
Otopsi menyimpulkan kematian akibat pembunuhan (pencekikan menurut laporan akhir). //
Pencarian nasional berubah menjadi pengungkapan.

**BAB · LAUNDRIE TEWAS — Bunuh diri di Florida.**

20 Oktober 2021 jasad Brian Laundrie ditemukan di taman Florida dengan luka tembak bunuh diri menurut otopsi. //
FBI kemudian merilis isi notebook-nya yang mengimplikasikan tanggung jawab atas kematian Gabby. //
Kasus ditutup investigasi tanpa sidang.

**BAB · UNDANG GABBY — Hukum untuk yang ditinggalkan.**

Kongres & negara bagian memperkenalkan rancangan ‘Gabby Petito Act’ soal pelatihan insiden domestik kepolisian. //
Keluarga mendirikan yayasan bantuan korban hubungan beracun. //
Van putih itu kini menjadi monumen digital jutaan perempuan yang tidak tertolong bodycam.

**VONIS/JAWABAN — FBI: Laundrie pelakunya. Tanpa vonis.**

FBI menyimpulkan Brian Laundrie bertanggung jawab atas kematian Gabby Petito (notebook & bukti lokasi). //
Laundrie tewas bunuh diri pada Oktober 2021 dan tidak pernah didakwa atas pembunuhan itu. //
Tidak ada putusan pengadilan terhadap siapa pun dalam kasus ini.

**SESUDAHNYA — Untuk Gabby yang menangis di Moab.**

Yayasan Gabby Petito menyediakan bantuan korban kekerasan domestik lintas negara bagian. //
Kepolisian AS merevisi pelatihan ‘insiden domestik’ pasca-bodycam Moab. //
Perjalanannya yang seharusnya menjadi album kebahagiaan menjadi kurikulum nasional.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Gabrielle ‘Gabby’ Petito
- Brian Laundrie
- Grand Teton National Park, Wyoming
- Moab, Utah
- Bodycam Moab 12 Agu 2021
- Notebook Laundrie
- AS
- FBI
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

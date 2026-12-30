# VINA CIREBON — DELAPAN TERPIDANA, SATU NAMA DIBURU
**Vertikal 9:16 | Durasi VO aktual ±143 detik (voice senja) | Status: berjalan**

## Ringkasan editorial

Vina Dewi Arsita (16) dan Muhammad Rizky Rudiana ‘Eky’ (16) ditemukan tewas di Jalan Perjuangan, Cirebon, 27 Agustus 2016. Polisi menyebut geng motor; tujuh terdakwa divonis seumur hidup pada 2017 dan satu terdakwa anak. Pada Mei 2024 Pegi Setiawan ditangkap sebagai tersangka yang lama di-DPO-kan; praperadilan memenangkan Pegi (penetapan tersangka tidak sah) dan ia bebas. Perdebatan publik tentang kekuatan bukti — visum, BAP, dan ‘DPO’ yang menghilang dari berkas — masih berlangsung hingga hari ini.

Delapan orang divonis seumur hidup (2017, inkrah). Pegi Setiawan ditangkap 2024, dinyatakan praperadilan tidak sah penangkapannya dan bebas; ia kemudian membantah tuduhan dan proses hukum lanjutan berjalan sesuai putusan pengadilan. Video ini tidak menyatakan siapa pun bersalah selain yang sudah divonis inkrah.

Peringatan konten: Kematian sepasang remaja. Tidak menampilkan foto korban dalam keadaan luka.

Pertanyaan sentral yang dijawab narasi: Dua jasad ditemukan. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/vina-cirebon/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Vina Dewi Arsita** (tokoh · KORBAN) — Remaja 16 tahun asal Cirebon, korban kasus 2016. · foto: belum tersedia (placeholder berlabel)
- **Muhammad Rizky Rudiana (Eky)** (tokoh · KORBAN) — Pasangan Vina, 16 tahun, ditemukan bersama di lokasi yang sama. · foto: belum tersedia (placeholder berlabel)
- **Delapan terpidana (2017)** (tokoh · TERPIDANA INKRAH) — Tujuh dewasa divonis seumur hidup; satu anak. Vonis berkekuatan hukum tetap. · foto: belum tersedia (placeholder berlabel)
- **Pegi Setiawan** (tokoh · MANTAN TERSANGKA · BEBAS VIA PRAPERADILAN) — Dinyatakan bebas setelah praperadilan 2024 memenangkan gugatannya atas penetapan tersangka. · foto: belum tersedia (placeholder berlabel)
- **Jalan Perjuangan, Cirebon** (tempat) — Lokasi penemuan jasad Vina & Eky, 27 Agustus 2016. · foto: ada
- **Pengadilan Negeri Cirebon** (tempat) — Tempat sidang para terdakwa 2017 & praperadilan Pegi 2024. · foto: ada
- **Visum et repertum** (bukti) — Bukti medis yang menjadi tulang punggung dakwaan awal. · foto: belum tersedia (placeholder berlabel)
- **Putusan praperadilan Pegi (2024)** (bukti) — Menyatakan penetapan tersangka Pegi tidak sah secara prosedural. · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Dua anak muda ditemukan tewas di jalan Cirebon. Negara menghukum delapan nama. Satu nama lagi membantah dari balik jeruji.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Jalan Perjuangan, Cirebon) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · JALAN ITU — 27 Agustus 2016 · dini hari — 00:08–00:23

**Narasi VO**

27 Agustus 2016, warga menemukan Vina dan Eky tewas di Jalan Perjuangan, Cirebon. Polisi bergerak cepat: motif yang diumumkan adalah geng motor. Dalam hitungan jam, nama-nama tersangka mulai beredar.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua jasad ditemukan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · PENANGKAPAN — September 2016 — 00:23–00:38

**Narasi VO**

Delapan orang diamankan dan ditetapkan tersangka. Berita-berita awal menyebut pembunuhan disertai kekerasan seksual. Sebagian terdakwa kemudian mencabut pengakuan dan mengaku dipaksa — klaim yang hingga kini diperdebatkan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Delapan nama diamankan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · VONIS — September 2017 — 00:38–00:54

**Narasi VO**

Pengadilan Negeri Cirebon memvonis tujuh terdakwa dewasa seumur hidup dan satu anak 8 tahun. Banding dan kasasi menguatkan vonis itu: delapan nama inkrah. Di luar ruang sidang, keluarga korban kedua kubu terus menuntut kebenaran.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Seumur hidup.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · NAMA BARU — Mei 2024 — 00:54–01:11

**Narasi VO**

Mei 2024, Polda Jabar menangkap Pegi Setiawan — nama yang disebut lama masuk daftar pencarian. Keluarga Pegi menyatakan ia tidak terlibat dan berada di Bandung saat kejadian. Penetapan tersangkanya langsung digugat ke praperadilan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: DPO yang lama hilang muncul.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · PRAPERADILAN — Juli 2024 — 01:11–01:28

**Narasi VO**

Hakim praperadilan PN Bandung menyatakan penetapan tersangka Pegi tidak sah secara prosedural. Pegi bebas. Ia membantah pernah menjadi anggota geng motor maupun pelaku. Status hukumnya bukan terpidana — ia adalah warga yang dibebaskan pengadilan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Tersangka dibebaskan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. BAB · MASIH BERDEBAT — 2024 – 2025 — 01:28–01:43

**Narasi VO**

Keluarga Vina dan sebagian penyidik mempertahankan vonis 2017. Komisi III & aktivis menuntut audit bukti: visum, BAP, dan DPO yang hilang dari berkas. Hingga kini perdebatan itu belum ditutup putusan baru.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua kebenaran bertabrakan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:43–02:05

**Narasi VO**

Vonis seumur hidup 2017 terhadap tujuh terdakwa dewasa (dan satu anak) berkekuatan hukum tetap. Pegi Setiawan bukan terpidana: penetapan tersangkanya dibatalkan hakim praperadilan pada 2024. Perkara ini adalah contoh paling nyata perbedaan antara ‘divonis’ dan ‘dinyatakan tersangka’ di mata hukum.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 02:05–02:22

**Narasi VO**

Keluarga dua korban tetap menuntut kepastian siapa pelaku sesungguhnya. Film dan dokumenter (2024) menghidupkan kembali perdebatan nasional soal bukti. Prinsipnya satu: siapa pun yang belum divonis inkrah berhak atas praduga tak bersalah.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/vina-cirebon/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Belum ada kata akhir.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi 2016, vonis 2017, dan penangkapan Pegi 2024. Pengadilan Negeri Bandung via pemberitaan — Putusan praperadilan Pegi Setiawan (penetapan tersangka tidak sah). Komnas HAM — Vonis delapan terdakwa — Komnas HAM & Komnas Perempuan mencatat proses.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi 2016, vonis 2017, dan penangkapan Pegi 2024 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/w/index.php?search=Vina%20Cirebon%20case
- **Pengadilan Negeri Bandung via pemberitaan** — Putusan praperadilan Pegi Setiawan (penetapan tersangka tidak sah) (putusan) · Juli 2024
  https://www.kompas.com/
- **Komnas HAM** — Vonis delapan terdakwa — Komnas HAM & Komnas Perempuan mencatat proses (resmi) · kritik prosedural sejak 2017
  https://www.komnasham.go.id/
- **Detik / Kompas** — Penangkapan Pegi Setiawan di Bandung, Mei 2024 (berita) · konferensi pers Polda Jabar
  https://news.detik.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 6 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py vina-cirebon` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/vina-cirebon/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±124 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±13 dtk — BAB · JALAN ITU — Dua jasad ditemukan.
- ±12 dtk — BAB · PENANGKAPAN — Delapan nama diamankan.
- ±15 dtk — BAB · VONIS — Seumur hidup.
- ±15 dtk — BAB · NAMA BARU — DPO yang lama hilang muncul.
- ±15 dtk — BAB · PRAPERADILAN — Tersangka dibebaskan.
- ±14 dtk — BAB · MASIH BERDEBAT — Dua kebenaran bertabrakan.
- ±18 dtk — VONIS/JAWABAN — Delapan inkrah. Satu bebas prosedural.
- ±14 dtk — SESUDAHNYA — Belum ada kata akhir.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Dua anak muda ditemukan tewas di jalan Cirebon. / Negara menghukum delapan nama. / Satu nama lagi membantah dari balik jeruji.

**BAB · JALAN ITU — Dua jasad ditemukan.**

27 Agustus 2016, warga menemukan Vina dan Eky tewas di Jalan Perjuangan, Cirebon. //
Polisi bergerak cepat: motif yang diumumkan adalah geng motor. //
Dalam hitungan jam, nama-nama tersangka mulai beredar.

**BAB · PENANGKAPAN — Delapan nama diamankan.**

Delapan orang diamankan dan ditetapkan tersangka. //
Berita-berita awal menyebut pembunuhan disertai kekerasan seksual. //
Sebagian terdakwa kemudian mencabut pengakuan dan mengaku dipaksa — klaim yang hingga kini diperdebatkan.

**BAB · VONIS — Seumur hidup.**

Pengadilan Negeri Cirebon memvonis tujuh terdakwa dewasa seumur hidup dan satu anak 8 tahun. //
Banding dan kasasi menguatkan vonis itu: delapan nama inkrah. //
Di luar ruang sidang, keluarga korban kedua kubu terus menuntut kebenaran.

**BAB · NAMA BARU — DPO yang lama hilang muncul.**

Mei 2024, Polda Jabar menangkap Pegi Setiawan — nama yang disebut lama masuk daftar pencarian. //
Keluarga Pegi menyatakan ia tidak terlibat dan berada di Bandung saat kejadian. //
Penetapan tersangkanya langsung digugat ke praperadilan.

**BAB · PRAPERADILAN — Tersangka dibebaskan.**

Hakim praperadilan PN Bandung menyatakan penetapan tersangka Pegi tidak sah secara prosedural. //
Pegi bebas. / Ia membantah pernah menjadi anggota geng motor maupun pelaku. //
Status hukumnya bukan terpidana — ia adalah warga yang dibebaskan pengadilan.

**BAB · MASIH BERDEBAT — Dua kebenaran bertabrakan.**

Keluarga Vina dan sebagian penyidik mempertahankan vonis 2017. //
Komisi III & aktivis menuntut audit bukti: visum, BAP, dan DPO yang hilang dari berkas. //
Hingga kini perdebatan itu belum ditutup putusan baru.

**VONIS/JAWABAN — Delapan inkrah. Satu bebas prosedural.**

Vonis seumur hidup 2017 terhadap tujuh terdakwa dewasa (dan satu anak) berkekuatan hukum tetap. //
Pegi Setiawan bukan terpidana: penetapan tersangkanya dibatalkan hakim praperadilan pada 2024. //
Perkara ini adalah contoh paling nyata perbedaan antara ‘divonis’ dan ‘dinyatakan tersangka’ di mata hukum.

**SESUDAHNYA — Belum ada kata akhir.**

Keluarga dua korban tetap menuntut kepastian siapa pelaku sesungguhnya. //
Film dan dokumenter (2024) menghidupkan kembali perdebatan nasional soal bukti. //
Prinsipnya satu: siapa pun yang belum divonis inkrah berhak atas praduga tak bersalah.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Vina Dewi Arsita
- Muhammad Rizky Rudiana (Eky)
- Delapan terpidana (2017)
- Pegi Setiawan
- Jalan Perjuangan, Cirebon
- Pengadilan Negeri Cirebon
- Visum et repertum
- Putusan praperadilan Pegi (2024)
- BAP
- DPO
- III
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

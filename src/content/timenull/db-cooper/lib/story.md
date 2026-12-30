# D.B. COOPER — PRIA DENGAN PARASUT YANG TAK PERNAH KEMBALI
**Vertikal 9:16 | Durasi VO aktual ±136 detik (voice senja) | Status: belum-terpecahkan**

## Ringkasan editorial

24 November 1971, pria berparasut yang kemudian dijuluki D.B. Cooper membajak Northwest Orient Flight 305 (Portland–Seattle) dengan bom palsu, menuntut US$200.000 dan empat parasut. Ia melompat dari tangga belakang Boeing 727 di atas hutan Clark County. FBI memburu lebih dari 1.000 tersangka potensial selama 45 tahun dan menutup penyelidikan aktif pada 2016 tanpa identitas resmi.

FBI menutup penyelidikan aktif Cooper pada 2016 tanpa menangkap siapa pun; kasus tetap terbuka secara administratif. Puluhan tersangka dicurigai FBI sepanjang 45 tahun tanpa dakwaan. Uang tebusan US$200.000 sebagian ditemukan di tepi Sungai Columbia (1980) — asal-usulnya tidak definitif dibuktikan dari penerbangan itu.

Peringatan konten: Pembajakan pesawat. Tidak ada korban tewas dalam penerbangan ini.

Pertanyaan sentral yang dijawab narasi: Cooper naik di Portland. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/db-cooper/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **‘D.B. Cooper’** (tokoh · PEMBJAK · IDENTITAS BELUM TERUNGKAP) — Nama keliru dari media; FBI tidak pernah mengidentifikasi siapa pun secara resmi. · foto: ada
- **William J. Rataczak** (tokoh · PILOT PENERBANGAN 305) — Kapten yang mendaratkan pesawat dengan patuh pada 1971. · foto: belum tersedia (placeholder berlabel)
- **Boeing 727, langit Washington** (tempat) — Penerbangan 305 Portland–Seattle tempat parasut diluncurkan. · foto: ada
- **Hutan Clark County, Washington** (tempat) — Zona lompatan Cooper pada malam badai 24 Nov 1971. · foto: ada
- **Catatan tebusan di Seattle** (bukti) — Tuntutan US$200.000 & 4 parasut yang diserahkan FBI. · foto: ada
- **Uang di tepi Columbia (1980)** (bukti) — Lembaran US$20 ditemukan anak-anak di bank sungai — kaitannya diperdebatkan. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:11

**Narasi VO**

Penerbang 305 mendarat di Seattle. Di dalamnya tersisa 36 penumpang selamat — dan satu pria dengan parasut yang melompat ke malam Northwest yang membeku.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/db-cooper/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Boeing 727, langit Washington) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: soft impact.

### 02. BAB · TIKET SATU ARAH — 24 November 1971 · 14.50 — 00:11–00:31

**Narasi VO**

Siang 24 November 1971, pria rapi berkacamata hitam membeli tiket satu arah Portland–Seattle. 30 menit setelah lepas landas, ia menyerahkan catatan: bom di koper, minta US$200.000 dan parasut. Penerbangan 305 berubah menjadi pembajakan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/db-cooper/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Cooper naik di Portland.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 03. BAB · SEATTLE — 24 – 25 November 1971 — 00:31–00:48

**Narasi VO**

Pesawat mendarat di Seattle. Cooper membebaskan 36 penumpang dan meminta bahan bakar lebih. Ia memerintahkan juru terbang menuju Meksiko dan membuka tangga belakang di udara. Di malam badai atas Clark County, ia melompat dengan dua parasut.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/db-cooper/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 36 penumpang dibebaskan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 04. BAB · 45 TAHUN BURU — 1972 – 2016 — 00:48–01:05

**Narasi VO**

FBI memeriksa lebih dari 1.000 orang selama 45 tahun. Nama-nama seperti Richard McCoy (yang membajak penerbangan lain 1972) dicurigai bergantian — tanpa dakwaan Cooper. Tidak ada satu pun memenuhi bukti resmi FBI.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/db-cooper/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Seribu tersangka.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 05. BAB · UANG DI SUNGAI — 1980 — 01:05–01:23

**Narasi VO**

1980, anak-anak menemukan lembaran US$20 membusuk di tepi Sungai Columbia. Nomor serinya cocok dengan uang tebusan — bukti terkuat keterkaitan yang pernah ada. Tetapi jalur sungai dari titik lompat ke lokasi temuan tetap diperdebatkan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/db-cooper/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Lembaran US$20 ditemukan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: paper slide.

### 06. BAB · DITUTUP AKTIF — Juli 2016 — 01:23–01:38

**Narasi VO**

Juli 2016, FBI resmi menutup penyelidikan aktif kasus Cooper. Arsipnya dibuka untuk publik — tetapi identitasnya tidak. D.B. Cooper menjadi buronan sukses satu-satunya dalam sejarah penerbangan komersial AS.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/db-cooper/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: FBI menyerah secara aktif.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:38–01:55

**Narasi VO**

Tidak ada siapa pun yang pernah didakwa atau divonis sebagai D.B. Cooper. FBI menutup penyelidikan aktif pada 2016 tanpa identifikasi resmi. Kasus pembajakan penerbangan komersial paling terkenal di dunia ini tetap belum terpecahkan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/db-cooper/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:55–02:15

**Narasi VO**

Perangkat pengaman ‘Cooper vane’ dipasang di semua Boeing 727 agar tangga belakang tak dapat dibuka di udara. Setiap pembajakan era modern ditangani dengan pelajaran dari Penerbangan 305. Hutan Clark County tetap dicari keluarganya — tetapi malam 1971 itu tidak menjawab.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/db-cooper/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Pintu pesawat berubah selamanya.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `mysterious`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi pembajakan 305 & penyelidikan FBI. FBI — Berkas D.B. Cooper Hijacking — FBI. BBC News — Penemuan uang tebusan di Sungai Columbia (1980).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi pembajakan 305 & penyelidikan FBI (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/D._B._Cooper
- **FBI** — Berkas D.B. Cooper Hijacking — FBI (resmi) · penutupan penyelidikan aktif 2016
  https://www.fbi.gov/history/famous-cases/db-cooper-hijacking
- **BBC News** — Penemuan uang tebusan di Sungai Columbia (1980) (berita) · lembaran US$20
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py db-cooper` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/db-cooper/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±116 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±11 dtk — PROLOG — Hook
- ±15 dtk — BAB · TIKET SATU ARAH — Cooper naik di Portland.
- ±16 dtk — BAB · SEATTLE — 36 penumpang dibebaskan.
- ±14 dtk — BAB · 45 TAHUN BURU — Seribu tersangka.
- ±15 dtk — BAB · UANG DI SUNGAI — Lembaran US$20 ditemukan.
- ±12 dtk — BAB · DITUTUP AKTIF — FBI menyerah secara aktif.
- ±15 dtk — VONIS/JAWABAN — Tidak ada vonis. Tidak ada nama.
- ±18 dtk — SESUDAHNYA — Pintu pesawat berubah selamanya.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Penerbang 305 mendarat di Seattle. / Di dalamnya tersisa 36 penumpang selamat — dan satu pria dengan parasut yang melompat ke malam Northwest yang membeku.

**BAB · TIKET SATU ARAH — Cooper naik di Portland.**

Siang 24 November 1971, pria rapi berkacamata hitam membeli tiket satu arah Portland–Seattle. //
30 menit setelah lepas landas, ia menyerahkan catatan: bom di koper, minta US$200.000 dan parasut. //
Penerbangan 305 berubah menjadi pembajakan.

**BAB · SEATTLE — 36 penumpang dibebaskan.**

Pesawat mendarat di Seattle. / Cooper membebaskan 36 penumpang dan meminta bahan bakar lebih. //
Ia memerintahkan juru terbang menuju Meksiko dan membuka tangga belakang di udara. //
Di malam badai atas Clark County, ia melompat dengan dua parasut.

**BAB · 45 TAHUN BURU — Seribu tersangka.**

FBI memeriksa lebih dari 1.000 orang selama 45 tahun. //
Nama-nama seperti Richard McCoy (yang membajak penerbangan lain 1972) dicurigai bergantian — tanpa dakwaan Cooper. //
Tidak ada satu pun memenuhi bukti resmi FBI.

**BAB · UANG DI SUNGAI — Lembaran US$20 ditemukan.**

1980, anak-anak menemukan lembaran US$20 membusuk di tepi Sungai Columbia. //
Nomor serinya cocok dengan uang tebusan — bukti terkuat keterkaitan yang pernah ada. //
Tetapi jalur sungai dari titik lompat ke lokasi temuan tetap diperdebatkan.

**BAB · DITUTUP AKTIF — FBI menyerah secara aktif.**

Juli 2016, FBI resmi menutup penyelidikan aktif kasus Cooper. //
Arsipnya dibuka untuk publik — tetapi identitasnya tidak. //
D.B. / Cooper menjadi buronan sukses satu-satunya dalam sejarah penerbangan komersial AS.

**VONIS/JAWABAN — Tidak ada vonis. Tidak ada nama.**

Tidak ada siapa pun yang pernah didakwa atau divonis sebagai D.B. / Cooper. //
FBI menutup penyelidikan aktif pada 2016 tanpa identifikasi resmi. //
Kasus pembajakan penerbangan komersial paling terkenal di dunia ini tetap belum terpecahkan.

**SESUDAHNYA — Pintu pesawat berubah selamanya.**

Perangkat pengaman ‘Cooper vane’ dipasang di semua Boeing 727 agar tangga belakang tak dapat dibuka di udara. //
Setiap pembajakan era modern ditangani dengan pelajaran dari Penerbangan 305. //
Hutan Clark County tetap dicari keluarganya — tetapi malam 1971 itu tidak menjawab.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- ‘D.B. Cooper’
- William J. Rataczak
- Boeing 727, langit Washington
- Hutan Clark County, Washington
- Catatan tebusan di Seattle
- Uang di tepi Columbia (1980)
- AS
- FBI
- US
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

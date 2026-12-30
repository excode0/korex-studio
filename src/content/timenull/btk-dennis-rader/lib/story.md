# BTK — ‘BIND THEM, TORTURE THEM, KILL THEM’
**Vertikal 9:16 | Durasi VO aktual ±131 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Dennis Rader — presiden dewan gereja dan petugas compliance — membunuh 10 orang di Wichita, Kansas, antara 1974 dan 1991, lalu mengirim surat dengan akronim BTK (Bind, Torture, Kill). Ia diam 2004 lalu kembali berkomunikasi; disket yang dikirimnya ke stasiun TV (Feb 2005) memuat metadata yang menuntun polisi kepadanya. Ia divonis 10 seumur hidup berturut-turut pada 2005.

Dennis Rader divonis 10 seumur hidup berturut-turut (175 tahun minimum) pada 2005 setelah mengaku 10 pembunuhan (1974–1991). Ia masih hidup di penjara Kansas. Penangkapan berawal dari disket yang ia kirim ke polisi (Feb 2005) yang metadatanya menunjuk ke dirinya — menurut FBI & Kansas Bureau.

Peringatan konten: Pembunuhan berantai berantai keluarga. Dinarasikan ringkas.

Pertanyaan sentral yang dijawab narasi: Satu keluarga lenyap. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/btk-dennis-rader/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Dennis Rader** (tokoh · TERPIDANA · 10 SEUMUR HIDUP) — ‘BTK Killer’; divonis 175 tahun minimum pada 2005. · foto: ada
- **Keluarga Otero (4 korban)** (tokoh · KORBAN PERTAMA) — Joseph, Julie, Joseph Jr. & Josie Otero — dibunuh 15 Jan 1974. · foto: belum tersedia (placeholder berlabel)
- **Wichita, Kansas** (tempat) — Kota tempat Rader membunuh 10 korban & tinggal sebagai warga teladan. · foto: ada
- **Sedgwick County Jail, Kansas** (tempat) — Tempat Rader menjalani masa tahannya pasca-vonis. · foto: belum tersedia (placeholder berlabel)
- **Disket ‘Christ Lutheran Church’** (bukti) — Disket (Feb 2005) yang metadatanya membocorkan identitas Rader. · foto: ada
- **Surat-syarat BTK** (bukti) — Komunikasi Rader dari 1974 hingga 2005 yang mengejar publisitas. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:10

**Narasi VO**

Selama 31 tahun Wichita takut pada tanda ‘BTK’. Pembunuhnya bermain kucing-kucingan dengan polisi — sampai satu disket menyerahkan namanya sendiri.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/btk-dennis-rader/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Wichita, Kansas) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: soft impact.

### 02. BAB · OTERO — 15 Januari 1974 — 00:10–00:27

**Narasi VO**

15 Januari 1974, empat anggota keluarga Otero dibunuh di rumah mereka di Wichita. Pelaku meninggalkan surat ke surat kabar menandatangani ‘BTK’ — Bind, Torture, Kill. Kota itu belajar nama baru untuk ketakutan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/btk-dennis-rader/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Satu keluarga lenyap.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 03. BAB · DUA DEKADE — 1977 – 1991 — 00:27–00:45

**Narasi VO**

Tujuh korban lagi menyusul hingga 1991 — total 10 pembunuhan Rader menurut pengakuannya. Ia menahan diri sesudahnya; Wichita perlahan bernapas. Rader menjadi warga dihormati: dewan gereja, pramuka, compliance officer.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/btk-dennis-rader/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Sepuluh korban, nol tersangka.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 04. BAB · KEMBALI BICARA — 2004 – 2005 — 00:45–01:02

**Narasi VO**

2004 surat BTK muncul lagi. Rader mengirim puisi, boneka berikat, dan disket ke stasiun televisi. Ia bertanya ke polisi: apakah disket bisa dilacak? Polisi meyakinkannya: tidak. Itu jebakan yang ia telan mentah-mentah.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/btk-dennis-rader/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Polisi dijawab tantangan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 05. BAB · METADATA — 25 Februari 2005 — 01:02–01:19

**Narasi VO**

Isi disket memuat data tersembunyi: nama ‘Dennis’ dan sebagai penulis file, ‘Christ Lutheran Church’. FBI menelusuri gereja itu — pendeta dan pemimpin dewan: Dennis Rader. Ia ditangkap di rumahnya di Park City keesokan paginya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/btk-dennis-rader/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Nama di dalam file.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: paper slide.

### 06. BAB · MENGAKU — Juni 2005 — 01:19–01:33

**Narasi VO**

Rader mengaku 10 pembunuhan di pengadilan dan meminta maaf — tanpa menangis. Hakim menjatuhkan 10 seumur hidup berturut-turut, minimum 175 tahun. Ia tidak akan pernah bebas.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/btk-dennis-rader/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: 10 seumur hidup.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:33–01:53

**Narasi VO**

Dennis Rader mengaku membunuh 10 orang (1974–1991) dan divonis 10 seumur hidup berturut-turut (2005). Penangkapannya berawal dari metadata disket yang ia kirim sendiri ke polisi. Ia menjalani hukumannya di penjara Kansas hingga hari ini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/btk-dennis-rader/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:53–02:10

**Narasi VO**

Keluarga korban mendirikan penanda peringatan untuk ke-10 korban Rader. Kasus ini menjadi studi forensik digital: metadata membunuh pelaku paling hati-hati sekalipun. Akronim BTK kini diajarkan di sekolah kriminal sebagai contoh kegilaan publisitas pelaku.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/btk-dennis-rader/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Wichita bernapas.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `investigative-dark`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi BTK, disket & vonis 10 seumur hidup. FBI — Penangkapan Rader lewat metadata disket (sejarah FBI Kansas City). BBC News — Vonis 175 tahun Rader.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi BTK, disket & vonis 10 seumur hidup (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Dennis_Rader
- **FBI** — Penangkapan Rader lewat metadata disket (sejarah FBI Kansas City) (resmi) · februari 2005
  https://www.fbi.gov/history/field-office-histories/kansascity
- **BBC News** — Vonis 175 tahun Rader (berita) · sidang Wichita 2005
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 2 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py btk-dennis-rader` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/btk-dennis-rader/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±107 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±14 dtk — BAB · OTERO — Satu keluarga lenyap.
- ±13 dtk — BAB · DUA DEKADE — Sepuluh korban, nol tersangka.
- ±14 dtk — BAB · KEMBALI BICARA — Polisi dijawab tantangan.
- ±15 dtk — BAB · METADATA — Nama di dalam file.
- ±12 dtk — BAB · MENGAKU — 10 seumur hidup.
- ±15 dtk — VONIS/JAWABAN — 10 seumur hidup berturut-turut.
- ±15 dtk — SESUDAHNYA — Wichita bernapas.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Selama 31 tahun Wichita takut pada tanda ‘BTK’. / Pembunuhnya bermain kucing-kucingan dengan polisi — sampai satu disket menyerahkan namanya sendiri.

**BAB · OTERO — Satu keluarga lenyap.**

15 Januari 1974, empat anggota keluarga Otero dibunuh di rumah mereka di Wichita. //
Pelaku meninggalkan surat ke surat kabar menandatangani ‘BTK’ — Bind, Torture, Kill. //
Kota itu belajar nama baru untuk ketakutan.

**BAB · DUA DEKADE — Sepuluh korban, nol tersangka.**

Tujuh korban lagi menyusul hingga 1991 — total 10 pembunuhan Rader menurut pengakuannya. //
Ia menahan diri sesudahnya; Wichita perlahan bernapas. //
Rader menjadi warga dihormati: dewan gereja, pramuka, compliance officer.

**BAB · KEMBALI BICARA — Polisi dijawab tantangan.**

2004 surat BTK muncul lagi. / Rader mengirim puisi, boneka berikat, dan disket ke stasiun televisi. //
Ia bertanya ke polisi: apakah disket bisa dilacak? / Polisi meyakinkannya: tidak. //
Itu jebakan yang ia telan mentah-mentah.

**BAB · METADATA — Nama di dalam file.**

Isi disket memuat data tersembunyi: nama ‘Dennis’ dan sebagai penulis file, ‘Christ Lutheran Church’. //
FBI menelusuri gereja itu — pendeta dan pemimpin dewan: Dennis Rader. //
Ia ditangkap di rumahnya di Park City keesokan paginya.

**BAB · MENGAKU — 10 seumur hidup.**

Rader mengaku 10 pembunuhan di pengadilan dan meminta maaf — tanpa menangis. //
Hakim menjatuhkan 10 seumur hidup berturut-turut, minimum 175 tahun. //
Ia tidak akan pernah bebas.

**VONIS/JAWABAN — 10 seumur hidup berturut-turut.**

Dennis Rader mengaku membunuh 10 orang (1974–1991) dan divonis 10 seumur hidup berturut-turut (2005). //
Penangkapannya berawal dari metadata disket yang ia kirim sendiri ke polisi. //
Ia menjalani hukumannya di penjara Kansas hingga hari ini.

**SESUDAHNYA — Wichita bernapas.**

Keluarga korban mendirikan penanda peringatan untuk ke-10 korban Rader. //
Kasus ini menjadi studi forensik digital: metadata membunuh pelaku paling hati-hati sekalipun. //
Akronim BTK kini diajarkan di sekolah kriminal sebagai contoh kegilaan publisitas pelaku.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Dennis Rader
- Keluarga Otero (4 korban)
- Wichita, Kansas
- Sedgwick County Jail, Kansas
- Disket ‘Christ Lutheran Church’
- Surat-syarat BTK
- BTK
- FBI
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

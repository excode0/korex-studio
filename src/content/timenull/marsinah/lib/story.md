# MARSINAH — BURUH YANG DITEMUKAN DI GUBUK
**Vertikal 9:16 | Durasi VO aktual ±132 detik (voice senja) | Status: historis**

## Ringkasan editorial

Marsinah (24), buruh PT Catur Putra Surya di Porong, Sidoarjo, menghilang setelah memimpin pemogokan menuntut kenaikan upah minimum (UMP) Mei 1993. Jasadnya ditemukan di sebuah gubuk di Wilangan, Nganjuk, dengan tanda kekerasan dan kekerasan seksual menurut laporan resmi. Sembilan pekerja pabrik ditahan; Komnas HAM menyebut prosesnya direkayasa. Marsinah dianugerahi gelar Pahlawan Nasional pada 10 November 2023.

Sembilan pekerja PT Catur Putra Surya ditangkap & sebagian dihukum ringan dalam proses yang sejak awal dikritik Komnas HAM sebagai rekayasa. Tidak ada aktor intelektual yang pernah divonis. Tahun 2023 Presiden menganugerahkan gelar Pahlawan Nasional. Penegakan hukum pidana atas pembunuhnya tetap belum tuntas — dicatat resmi seperti adanya.

Peringatan konten: Korban kekerasan seksual & pembunuhan. Narasi ringkas tanpa detail.

Pertanyaan sentral yang dijawab narasi: Menagih upah. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/marsinah/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Marsinah** (tokoh · KORBAN · AKTIVIS BURUH) — Buruh & penggerak mogok PT Catur Putra Surya, usia 24 tahun. · foto: ada
- **9 pekerja PT Catur Putra Surya** (tokoh · TERDAKWA (PROSES DIKRITIK)) — Ditahan dan sebagian dihukum dalam perkara yang dinilai direkayasa Komnas HAM. · foto: belum tersedia (placeholder berlabel)
- **Porong, Sidoarjo** (tempat) — Pabrik jam PT Catur Putra Surya tempat Marsinah bekerja & mogok. · foto: ada
- **Wilangan, Nganjuk** (tempat) — Gubuk tempat jasad Marsinah ditemukan, 8 Mei 1993. · foto: ada
- **Tuntutan upah mogok** (bukti) — Dokumen mogok 42 pekerja — konteks sebelum Marsinah hilang. · foto: ada
- **Laporan Komnas HAM** (bukti) — Menilai penyidikan & penahanan pekerja sebagai rekayasa. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Seorang buruh berani menagih upah. Tiga hari kemudian ia ditemukan tewas. Siapa yang membayar upah terakhir itu?

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Porong, Sidoarjo) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · MOGOK — Awal Mei 1993 — 00:08–00:27

**Narasi VO**

Awal Mei 1993. Ratusan buruh PT Catur Putra Surya di Porong mogok menuntut upah minimum yang belum dibayar penuh. Marsinah, 24 tahun, menjadi juru bicara yang berani bersuara ke media. Perusahaan menelan tuntutan itu sebagai ancaman.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Menagih upah.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · HILANG — 3 – 8 Mei 1993 — 00:27–00:41

**Narasi VO**

3 Mei, Marsinah menghilang. Keluarga dan serikat mencarinya tanpa hasil. 8 Mei, warga menemukan jasad perempuan di gubuk Wilangan, Nganjuk. Identitasnya: Marsinah. Dengan tanda kekerasan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Tiga hari lenyap.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · PENANGKAPAN — Mei 1993 — 00:41–00:54

**Narasi VO**

Polisi menahan sembilan pekerja pabrik yang sama — bukan orang luar. Sebagian mengaku dalam kondisi yang kemudian dipersoalkan. Komnas HAM turun tangan dan menyebut prosesnya tidak sah.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Sembilan orang ditahan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · PENGADILAN — 1993 — 00:54–01:07

**Narasi VO**

Pengadilan menghukum sejumlah pekerja dengan pidana ringan hingga sedang. Tidak satu pun vonis itu menyebut aktor intelektual di balik pembunuhan. Publik mencatat: yang dihukum bukan yang merencanakan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Hukuman tanpa jawaban.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · KOMNAS HAM — 2001 — 01:07–01:23

**Narasi VO**

Komnas HAM menerbitkan temuan: pelanggaran HAM berat dalam penanganan kasus Marsinah. Penyelidikan pro-justitia yang direkomendasikan tidak pernah melonjak menjadi vonis baru. Kasus berhenti sebagai arsip yang menyakitkan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Rekayasa itu resmi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. BAB · PAHLAWAN — 10 November 2023 — 01:23–01:37

**Narasi VO**

Presiden Joko Widodo menganugerahkan gelar Pahlawan Nasional kepada Marsinah. Tiga puluh tahun setelah kematiannya, negara menyebut namanya dengan hormat. Tapi pengadilan yang menghukum pembunuhnya tidak pernah duduk.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Negara mengingatnya.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:37–01:53

**Narasi VO**

Sejumlah pekerja pabrik dihukum dalam proses yang dikritik Komnas HAM sebagai rekayasa. Tidak ada putusan yang menghukum perencana pembunuhan Marsinah. Status kasus ini historis: pelajaran tentang penyelidikan yang diarahkan ke sasaran yang salah.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 01:53–02:11

**Narasi VO**

Serikat buruh dan aktivis HAM membaca nama Marsinah setiap peringatan buruh 1 Mei. Gelar Pahlawan Nasional (2023) adalah pengakuan negara, bukan putusan pidana. Tuntutan lama tetap sama: ungkap aktor intelektual, hentikan kriminalisasi mogok.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/marsinah/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Namanya tetap ditagih.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi mogok, penemuan jasad & proses hukum. Komnas HAM — Temuan Komnas HAM soal penanganan kasus Marsinah. Antara / Setneg — Marsinah dianugerahi Pahlawan Nasional 10 November 2023.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi mogok, penemuan jasad & proses hukum (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Marsinah
- **Komnas HAM** — Temuan Komnas HAM soal penanganan kasus Marsinah (resmi) · penilaian rekayasa & pelanggaran HAM
  https://www.komnasham.go.id/
- **Antara / Setneg** — Marsinah dianugerahi Pahlawan Nasional 10 November 2023 (berita) · pengakuan negara
  https://www.antaranews.com/
- **Tempo / Kompas arsip** — Perjalanan mogok buruh Porong Mei 1993 (berita) · konteks UMP & mogok
  https://www.kompas.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py marsinah` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/marsinah/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±114 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±16 dtk — BAB · MOGOK — Menagih upah.
- ±11 dtk — BAB · HILANG — Tiga hari lenyap.
- ±12 dtk — BAB · PENANGKAPAN — Sembilan orang ditahan.
- ±12 dtk — BAB · PENGADILAN — Hukuman tanpa jawaban.
- ±12 dtk — BAB · KOMNAS HAM — Rekayasa itu resmi.
- ±13 dtk — BAB · PAHLAWAN — Negara mengingatnya.
- ±15 dtk — VONIS/JAWABAN — Vonis tanpa pelaku intelektual.
- ±15 dtk — SESUDAHNYA — Namanya tetap ditagih.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Seorang buruh berani menagih upah. / Tiga hari kemudian ia ditemukan tewas. / Siapa yang membayar upah terakhir itu?

**BAB · MOGOK — Menagih upah.**

Awal Mei 1993. / Ratusan buruh PT Catur Putra Surya di Porong mogok menuntut upah minimum yang belum dibayar penuh. //
Marsinah, 24 tahun, menjadi juru bicara yang berani bersuara ke media. //
Perusahaan menelan tuntutan itu sebagai ancaman.

**BAB · HILANG — Tiga hari lenyap.**

3 Mei, Marsinah menghilang. / Keluarga dan serikat mencarinya tanpa hasil. //
8 Mei, warga menemukan jasad perempuan di gubuk Wilangan, Nganjuk. //
Identitasnya: Marsinah. / Dengan tanda kekerasan.

**BAB · PENANGKAPAN — Sembilan orang ditahan.**

Polisi menahan sembilan pekerja pabrik yang sama — bukan orang luar. //
Sebagian mengaku dalam kondisi yang kemudian dipersoalkan. //
Komnas HAM turun tangan dan menyebut prosesnya tidak sah.

**BAB · PENGADILAN — Hukuman tanpa jawaban.**

Pengadilan menghukum sejumlah pekerja dengan pidana ringan hingga sedang. //
Tidak satu pun vonis itu menyebut aktor intelektual di balik pembunuhan. //
Publik mencatat: yang dihukum bukan yang merencanakan.

**BAB · KOMNAS HAM — Rekayasa itu resmi.**

Komnas HAM menerbitkan temuan: pelanggaran HAM berat dalam penanganan kasus Marsinah. //
Penyelidikan pro-justitia yang direkomendasikan tidak pernah melonjak menjadi vonis baru. //
Kasus berhenti sebagai arsip yang menyakitkan.

**BAB · PAHLAWAN — Negara mengingatnya.**

Marsinah dikenang sebagai pahlawan buruh dan penerima Penghargaan Yap Thiam Hien. //
Tiga puluh tahun setelah kematiannya, negara menyebut namanya dengan hormat. //
Tapi pengadilan yang menghukum pembunuhnya tidak pernah duduk.

**VONIS/JAWABAN — Vonis tanpa pelaku intelektual.**

Sejumlah pekerja pabrik dihukum dalam proses yang dikritik Komnas HAM sebagai rekayasa. //
Tidak ada putusan yang menghukum perencana pembunuhan Marsinah. //
Status kasus ini historis: pelajaran tentang penyelidikan yang diarahkan ke sasaran yang salah.

**SESUDAHNYA — Namanya tetap ditagih.**

Serikat buruh dan aktivis HAM membaca nama Marsinah setiap peringatan buruh 1 Mei. //
Pengakuan sebagai pahlawan buruh adalah pengakuan publik, bukan putusan pidana. //
Tuntutan lama tetap sama: ungkap aktor intelektual, hentikan kriminalisasi mogok.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Marsinah
- 9 pekerja PT Catur Putra Surya
- Porong, Sidoarjo
- Wilangan, Nganjuk
- Tuntutan upah mogok
- Laporan Komnas HAM
- HAM
- PT
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

# IDAHO — EMPAT MAHASISWA, SATU MALAM DI KING ROAD
**Vertikal 9:16 | Durasi VO aktual ±118 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Dini hari 13 November 2022, Kaylee Goncalves, Madison Mogen, Xana Kernodle, dan Ethan Chapin dibunuh dengan pisau di rumah sewaan 1122 King Road, Moscow, Idaho — dekat kampus Universitas Idaho. Bryan Kohberger (mahasiswa kriminologi) ditangkap di Pennsylvania 30 Desember 2022 lewat DNA di sarung pisau. Juli 2025 ia mengaku bersalah dan divonis empat seumur hidup berturut-turut (menghindari hukuman mati).

Bryan Kohberger ditangkap di Pennsylvania 30 Des 2022. Juli 2025 ia mengaku bersalah atas empat pembunuhan (plea deal menghindari hukuman mati) dan divonis empat seumur hidup berturut-turut tanpa parole oleh pengadilan Idaho. Motif tidak pernah dinyatakan resmi oleh jaksa di persidangan plea.

Peringatan konten: Pembunuhan empat mahasiswa dengan pisau. Tanpa detail TKP.

Pertanyaan sentral yang dijawab narasi: Empat nyawa malam itu. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/idaho-murders-kohberger/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Bryan Kohberger** (tokoh · TERPIDANA · 4 SEUMUR HIDUP (2025)) — Mengaku bersalah Juli 2025; empat seumur hidup berturut-turut. · foto: belum tersedia (placeholder berlabel)
- **Kaylee Goncalves dkk. (4 korban)** (tokoh · KORBAN · MAHASISWA) — Empat mahasiswa Universitas Idaho yang dibunuh 13 Nov 2022. · foto: belum tersedia (placeholder berlabel)
- **1122 King Road, Moscow** (tempat) — Rumah sewaan lokasi pembunuhan empat mahasiswa. · foto: ada
- **Universitas Idaho** (tempat) — Kampus tempat para korban belajar — ditutup untuk penyelidikan. · foto: belum tersedia (placeholder berlabel)
- **Sarung pisau ber-DNA** (bukti) — Bukti di TKP yang jodohkan Kohberger lewat silsilah DNA (2022). · foto: ada
- **Data menara ponsel & Hyundai putih** (bukti) — Jejak kendaraan dan lokasi yang memberatkan menurut dakwaan. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:09

**Narasi VO**

Pukul 04.00 dini hari di Moscow, Idaho, empat mahasiswa dibunuh di rumah mereka. Kota kampus kecil itu tidak pernah sama.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/idaho-murders-kohberger/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (1122 King Road, Moscow) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · KING ROAD — 13 November 2022 · dini hari — 00:09–00:28

**Narasi VO**

Dini hari Minggu 13 November 2022, Kaylee Goncalves, Madison Mogen, Xana Kernodle, dan Ethan Chapin dibunuh dengan pisau di rumah King Road, Moscow. Dua teman serumah yang selamat tidak terbangun. Pagi harinya polisi menemukan tempat kejadian yang mengguncang kota kecil itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/idaho-murders-kohberger/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Empat nyawa malam itu.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · DITANGKAP DI PENNSYLVANIA — 30 Desember 2022 — 00:28–00:49

**Narasi VO**

Penyidik mencocokkan DNA pada sarung pisau di TKP dengan profil keluarga Kohberger lewat silsilah genetik menyusul pengembangan penyelidikan. 30 Desember 2022, Bryan Kohberger ditangkap di rumah orang tuanya di Pennsylvania. Ia adalah mahasiswa doktor kriminologi — ironi yang mengguncang publik.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/idaho-murders-kohberger/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: DNA sarung pisau.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · SIDANG BERPINDAH — 2023 – 2025 — 00:49–01:03

**Narasi VO**

Persidangan dipindah ke Boise karena publisitas di Latah County. Pengadilan mengabulkan pengecualian hukuman mati lewat plea yang dinegosiasi keluarga korban. Motif tidak diungkap jaksa dalam proses ini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/idaho-murders-kohberger/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Venue dipindah ke Boise.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · MENGAKU BERSALAH — Juli 2025 — 01:03–01:19

**Narasi VO**

Juli 2025 Kohberger mengaku bersalah atas empat pembunuhan tingkat pertama. Hakim menjatuhkan empat seumur hidup berturut-turut tanpa parole. Plea itu menghilangkan kemungkinan hukuman mati — keputusan yang diperdebatkan keluarga.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/idaho-murders-kohberger/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Empat seumur hidup.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. PUTUSAN —  — 01:19–01:38

**Narasi VO**

Bryan Kohberger mengaku bersalah atas empat pembunuhan mahasiswa Universitas Idaho (Juli 2025). Ia divonis empat hukuman seumur hidup berturut-turut tanpa parole — plea deal menghindari hukuman mati. Motif pembunuhan tidak diumumkan resmi oleh jaksa dalam proses plea tersebut.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/idaho-murders-kohberger/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 07. SESUDAHNYA —  — 01:38–01:58

**Narasi VO**

Rumah 1122 King Road dibongkar Universitas Idaho setelah keluarga menyetujui penghancuran. Empat beasiswa & taman memorial didirikan untuk Kaylee, Madison, Xana, dan Ethan. Kota Moscow kini mengajar kelas keamanan kampus dengan pelajaran malam 13 November itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/idaho-murders-kohberger/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: King Road dibongkar.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 08. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi King Road & penangkapan Kohberger. Wikipedia — Profil Kohberger & pengakuan 2025. FBI / Idaho State Police — Penangkapan Kohberger 30 Desember 2022.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi King Road & penangkapan Kohberger (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/2022_University_of_Idaho_murders
- **Wikipedia** — Profil Kohberger & pengakuan 2025 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Bryan_Kohberger
- **FBI / Idaho State Police** — Penangkapan Kohberger 30 Desember 2022 (resmi) · DNA sarung pisau
  https://www.fbi.gov/
- **BBC News** — Pengakuan bersalah & vonis empat seumur hidup (2025) (berita) · plea Idaho
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 3 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py idaho-murders-kohberger` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/idaho-murders-kohberger/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±103 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±9 dtk — PROLOG — Hook
- ±18 dtk — BAB · KING ROAD — Empat nyawa malam itu.
- ±18 dtk — BAB · DITANGKAP DI PENNSYLVANIA — DNA sarung pisau.
- ±12 dtk — BAB · SIDANG BERPINDAH — Venue dipindah ke Boise.
- ±13 dtk — BAB · MENGAKU BERSALAH — Empat seumur hidup.
- ±17 dtk — VONIS/JAWABAN — Mengaku bersalah: 4 seumur hidup.
- ±16 dtk — SESUDAHNYA — King Road dibongkar.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Pukul 04.00 dini hari di Moscow, Idaho, empat mahasiswa dibunuh di rumah mereka. / Kota kampus kecil itu tidak pernah sama.

**BAB · KING ROAD — Empat nyawa malam itu.**

Dini hari Minggu 13 November 2022, Kaylee Goncalves, Madison Mogen, Xana Kernodle, dan Ethan Chapin dibunuh dengan pisau di rumah King Road, Moscow. //
Dua teman serumah yang selamat tidak terbangun. //
Pagi harinya polisi menemukan tempat kejadian yang mengguncang kota kecil itu.

**BAB · DITANGKAP DI PENNSYLVANIA — DNA sarung pisau.**

Penyidik mencocokkan DNA pada sarung pisau di TKP dengan profil keluarga Kohberger lewat silsilah genetik menyusul pengembangan penyelidikan. //
30 Desember 2022, Bryan Kohberger ditangkap di rumah orang tuanya di Pennsylvania. //
Ia adalah mahasiswa doktor kriminologi — ironi yang mengguncang publik.

**BAB · SIDANG BERPINDAH — Venue dipindah ke Boise.**

Persidangan dipindah ke Boise karena publisitas di Latah County. //
Pengadilan mengabulkan pengecualian hukuman mati lewat plea yang dinegosiasi keluarga korban. //
Motif tidak diungkap jaksa dalam proses ini.

**BAB · MENGAKU BERSALAH — Empat seumur hidup.**

Juli 2025 Kohberger mengaku bersalah atas empat pembunuhan tingkat pertama. //
Hakim menjatuhkan empat seumur hidup berturut-turut tanpa parole. //
Plea itu menghilangkan kemungkinan hukuman mati — keputusan yang diperdebatkan keluarga.

**VONIS/JAWABAN — Mengaku bersalah: 4 seumur hidup.**

Bryan Kohberger mengaku bersalah atas empat pembunuhan mahasiswa Universitas Idaho (Juli 2025). //
Ia divonis empat hukuman seumur hidup berturut-turut tanpa parole — plea deal menghindari hukuman mati. //
Motif pembunuhan tidak diumumkan resmi oleh jaksa dalam proses plea tersebut.

**SESUDAHNYA — King Road dibongkar.**

Rumah 1122 King Road dibongkar Universitas Idaho setelah keluarga menyetujui penghancuran. //
Empat beasiswa & taman memorial didirikan untuk Kaylee, Madison, Xana, dan Ethan. //
Kota Moscow kini mengajar kelas keamanan kampus dengan pelajaran malam 13 November itu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Bryan Kohberger
- Kaylee Goncalves dkk. (4 korban)
- 1122 King Road, Moscow
- Universitas Idaho
- Sarung pisau ber-DNA
- Data menara ponsel & Hyundai putih
- DNA
- TKP
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

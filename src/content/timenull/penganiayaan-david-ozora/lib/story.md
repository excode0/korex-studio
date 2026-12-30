# DAVID OZORA — KOMA YANG MENGUBAH INDONESIA
**Vertikal 9:16 | Durasi VO aktual ±104 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

20 Februari 2023, Mario Dandy Satriyo (putra pejabat pajak Rafael Alun) menganiaya David Ozora (17) di Pesanggrahan, Jakarta Selatan, atas dugaan penghinaan. David koma berbulan-bulan. Mario divonis 12 tahun (Sep 2023); Shane Lukas & Agnes Gracia (anak) dihukum dalam pengadilan anak. Kasus ini memicu pengusutan harta ayah Mario dan reformasi gaya hidup ASN.

Mario Dandy Satriyo divonis 12 tahun (PN Jaksel, Sep 2023). Shane Lukas divonis 4 tahun 6 bulan (anak) — kemudian penyesuaian usia/dewasa dalam proses. Agnes Gracia (anak) divonis 3 tahun 6 bulan di pengadilan anak. David selamat setelah koma panjang; menuntut pemulihan penuh menurut keluarga & kuasa hukum.

Peringatan konten: Penganiayaan berat remaja. Tidak ada video kekerasan.

Pertanyaan sentral yang dijawab narasi: David dipukuli. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/penganiayaan-david-ozora/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **David Ozora** (tokoh · KORBAN · SELAMAT SETELAH KOMA) — Remaja 17 tahun yang dianiaya berat; menjadi simbol keadilan publik. · foto: belum tersedia (placeholder berlabel)
- **Mario Dandy Satriyo** (tokoh · TERPIDANA · 12 TAHUN) — Pelaku utama penganiayaan; divonis PN Jakarta Selatan. · foto: belum tersedia (placeholder berlabel)
- **Shane Lukas** (tokoh · TERPIDANA · ANAK) — Ikut serta dalam penganiayaan; divonis pengadilan anak. · foto: belum tersedia (placeholder berlabel)
- **Agnes Gracia** (tokoh · TERPIDANA · ANAK) — Perempuan anak yang divonis turut serta mendorong kejadian. · foto: belum tersedia (placeholder berlabel)
- **Pesanggrahan, Jakarta Selatan** (tempat) — Lokasi penganiayaan David Ozora, 20 Februari 2023. · foto: belum tersedia (placeholder berlabel)
- **Pengadilan Negeri Jakarta Selatan** (tempat) — Tempat vonis Mario Dandy (12 tahun, 2023). · foto: belum tersedia (placeholder berlabel)
- **Video penganiayaan** (bukti) — Rekaman yang disebar dan menjadi bukti publik awal. · foto: belum tersedia (placeholder berlabel)
- **Visum David Ozora** (bukti) — Bukti medis cedera berat & koma panjang. · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Seorang remaja dipukuli hingga koma di gang Jakarta Selatan. Videonya mengubah cara Indonesia melihat ‘anak pejabat’.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/penganiayaan-david-ozora/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan plate ilustrasi (foto arsip konteks untuk Pesanggrahan belum tersedia) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · GANG ITU — 20 Februari 2023 — 00:08–00:25

**Narasi VO**

20 Februari 2023. David Ozora dianiaya Mario Dandy di sebuah gang di Pesanggrahan. Menurut dakwaan, pemicu adalah kabar penghinaan terhadap mantan kekasih Mario. David terbaring koma. Indonesia menahan napas.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/penganiayaan-david-ozora/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: David dipukuli.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · VIDEO — Maret 2023 — 00:25–00:39

**Narasi VO**

Video penganiayaan beredar luas. Nama Mario — putra pejabat pajak — terekspos. Publik menuntut bukan sekadar hukuman, tetapi audit seluruh keluarganya. Di ruang ICU, David berjuang hidup berminggu-minggu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/penganiayaan-david-ozora/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Kemarahan meledak.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · VONIS 12 TAHUN — September 2023 — 00:39–00:54

**Narasi VO**

PN Jakarta Selatan memvonis Mario Dandy 12 tahun penjara. Shane Lukas dan Agnes Gracia dihukum di pengadilan anak dengan vonis lebih ringan. Vonis itu langsung dibandingkan keluarga dengan ‘keadilan untuk David’.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/penganiayaan-david-ozora/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Mario dihukum.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · PULIH PELAN — 2023 – kini — 00:54–01:08

**Narasi VO**

David keluar dari koma dan menjalani rehabilitasi panjang menurut keterangan keluarga. Ia kembali sekolah secara bertahap dengan pendampingan medis. Keluarganya mendirikan advokasi korban kekerasan anak.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/penganiayaan-david-ozora/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: David belajar lagi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. PUTUSAN —  — 01:08–01:28

**Narasi VO**

Mario Dandy Satriyo divonis 12 tahun penjara atas penganiayaan berat (2023). Shane Lukas & Agnes Gracia dihukum dalam pengadilan anak terkait peristiwa yang sama. Ayah Mario — Rafael Alun — divonis terpisah 14 tahun atas korupsi (halaman kasusnya sendiri).

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/penganiayaan-david-ozora/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 07. SESUDAHNYA —  — 01:28–01:44

**Narasi VO**

David Ozora menjadi wajah kampanye anti-kekerasan terhadap anak. Kasus ini memicu audit gaya hidup pejabat pajak dan ASN secara nasional. Pertanyaannya tetap hidup: cukupkah 12 tahun untuk koma yang mengubah satu keluarga?

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/penganiayaan-david-ozora/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Satu koma, satu republik belajar.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 08. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi penganiayaan & vonis 12 tahun. Wikipedia — Profil Mario Dandy & sidangnya. Kompas — Vonis 12 tahun Mario Dandy — PN Jakarta Selatan.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi penganiayaan & vonis 12 tahun (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/w/index.php?search=Penganiayaan%20David%20Ozora
- **Wikipedia** — Profil Mario Dandy & sidangnya (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/w/index.php?search=Mario%20Dandy%20Satriyo
- **Kompas** — Vonis 12 tahun Mario Dandy — PN Jakarta Selatan (berita) · September 2023
  https://www.kompas.com/
- **Detik** — Kondisi & pemulihan David Ozora (berita) · keterangan keluarga & kuasa hukum
  https://news.detik.com/

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 7 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py penganiayaan-david-ozora` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/penganiayaan-david-ozora/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±88 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±13 dtk — BAB · GANG ITU — David dipukuli.
- ±12 dtk — BAB · VIDEO — Kemarahan meledak.
- ±14 dtk — BAB · VONIS 12 TAHUN — Mario dihukum.
- ±11 dtk — BAB · PULIH PELAN — David belajar lagi.
- ±17 dtk — VONIS/JAWABAN — Mario: 12 tahun.
- ±14 dtk — SESUDAHNYA — Satu koma, satu republik belajar.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Seorang remaja dipukuli hingga koma di gang Jakarta Selatan. / Videonya mengubah cara Indonesia melihat ‘anak pejabat’.

**BAB · GANG ITU — David dipukuli.**

20 Februari 2023. / David Ozora dianiaya Mario Dandy di sebuah gang di Pesanggrahan. //
Menurut dakwaan, pemicu adalah kabar penghinaan terhadap mantan kekasih Mario. //
David terbaring koma. / Indonesia menahan napas.

**BAB · VIDEO — Kemarahan meledak.**

Video penganiayaan beredar luas. / Nama Mario — putra pejabat pajak — terekspos. //
Publik menuntut bukan sekadar hukuman, tetapi audit seluruh keluarganya. //
Di ruang ICU, David berjuang hidup berminggu-minggu.

**BAB · VONIS 12 TAHUN — Mario dihukum.**

PN Jakarta Selatan memvonis Mario Dandy 12 tahun penjara. //
Shane Lukas dan Agnes Gracia dihukum di pengadilan anak dengan vonis lebih ringan. //
Vonis itu langsung dibandingkan keluarga dengan ‘keadilan untuk David’.

**BAB · PULIH PELAN — David belajar lagi.**

David keluar dari koma dan menjalani rehabilitasi panjang menurut keterangan keluarga. //
Ia kembali sekolah secara bertahap dengan pendampingan medis. //
Keluarganya mendirikan advokasi korban kekerasan anak.

**VONIS/JAWABAN — Mario: 12 tahun.**

Mario Dandy Satriyo divonis 12 tahun penjara atas penganiayaan berat (2023). //
Shane Lukas & Agnes Gracia dihukum dalam pengadilan anak terkait peristiwa yang sama. //
Ayah Mario — Rafael Alun — divonis terpisah 14 tahun atas korupsi (halaman kasusnya sendiri).

**SESUDAHNYA — Satu koma, satu republik belajar.**

David Ozora menjadi wajah kampanye anti-kekerasan terhadap anak. //
Kasus ini memicu audit gaya hidup pejabat pajak dan ASN secara nasional. //
Pertanyaannya tetap hidup: cukupkah 12 tahun untuk koma yang mengubah satu keluarga?

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- David Ozora
- Mario Dandy Satriyo
- Shane Lukas
- Agnes Gracia
- Pesanggrahan, Jakarta Selatan
- Pengadilan Negeri Jakarta Selatan
- Video penganiayaan
- Visum David Ozora
- ASN
- ICU
- PN
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.

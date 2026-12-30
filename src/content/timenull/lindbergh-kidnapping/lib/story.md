# LINDBERGH — BAYI YANG HILANG DARI RUMAH DI BUKIT
**Vertikal 9:16 | Durasi VO aktual ±144 detik (voice senja) | Status: historis**

## Ringkasan editorial

Charles Augustus Lindbergh Jr. (20 bulan), putra pahlawan penerbangan Charles Lindbergh, diculik dari rumah keluarganya di Hopewell, New Jersey, pada malam 1 Maret 1932. Surat tebusan menuntut US$50.000; uang diserahkan 2 April. Jasad bayi ditemukan 12 Mei di hutan. Bruno Hauptmann, imigran Jerman, ditangkap 1934 dengan uang tebusan di garasinya; ia divonis mati 1935 dan dieksekusi 1936.

Bruno Richard Hauptmann divonis mati oleh pengadilan New Jersey (1935) dan dieksekusi 3 April 1936. Bukti circumstantial (uang tebusan, tulisan tangan, tangga) kuat menurut dakwaan, meski perdebatan keraguan wajar berlangsung dalam sejarah hingga hari ini. Jasad bayi ditemukan 12 Mei 1932 di hutan dekat Hopewell.

Peringatan konten: Penculikan bayi berujung kematian.

Pertanyaan sentral yang dijawab narasi: Bayi lenyap dari rumahnya. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/lindbergh-kidnapping/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Charles Augustus Lindbergh Jr.** (tokoh · KORBAN · 20 BULAN) — Putra Charles & Anne Lindbergh yang diculik dari Hopewell. · foto: ada
- **Bruno Richard Hauptmann** (tokoh · TERPIDANA MATI · DIEKSEKUSI 1936) — Tukang kayu Jerman yang divonis menculik & membunuh bayi itu. · foto: ada
- **Charles Lindbergh** (tokoh · AYAH KORBAN · PENERBANG) — Penerbang trans-Atlantik pertama yang menjadi ayah korban kasus ini. · foto: ada
- **Hopewell, New Jersey** (tempat) — Rumah Lindbergh tempat bayi diculik dari kamar lantai dua. · foto: ada
- **St. Raymond's Cemetery, Bronx** (tempat) — Makam Hauptmann setelah eksekusi 1936. · foto: ada
- **Tangga kayu penculikan** (bukti) — Tangga khusus yang ditinggalkan di jendela kamar bayi. · foto: ada
- **Uang tebusan di garasi** (bukti) — Sertifikat emas tebusan ditemukan di garasi Hauptmann. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:11

**Narasi VO**

1 Maret 1932, bayi 20 bulan diculik dari kamarnya di Hopewell. Tebusan US$50.000 dibayar — bayinya tetap tidak pulang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Hopewell, New Jersey) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · KAMAR ITU — 1 Maret 1932 · 22.00 — 00:11–00:27

**Narasi VO**

Malam 1 Maret 1932, pengasuh menemukan kamar bayi Lindbergh kosong di lantai dua rumah Hopewell. Secarik surat di jendela menuntut tebusan US$50.000. Amerika menahan napas: bayi pahlawan penerbangan diculik.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Bayi lenyap dari rumahnya.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · TEBUSAN DIBAYAR — 2 April 1932 — 00:27–00:40

**Narasi VO**

2 April, perantara menyerahkan US$50.000 di kuburan St. Raymond, Bronx. Penerima tebusan — kelak dikaitkan dengan Hauptmann — kabur. Keluarga menunggu telepon yang tidak pernah datang.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Uang diserahkan di kuburan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · HUTAN ITU — 12 Mei 1932 — 00:40–00:56

**Narasi VO**

12 Mei 1932, seorang sopir menemukan jasad bayi membusuk di hutan dekat Hopewell. Identitas dikonfirmasi: Charles Jr. — meninggal tak lama setelah diculik. Kasus penculikan berubah menjadi pembunuhan.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Jasad bayi ditemukan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi archival-sequence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · GARASI HAUPTMANN — September 1934 — 00:56–01:14

**Narasi VO**

September 1934, Bruno Hauptmann membayar bensin dengan sertifikat emas tebusan. Polisi menemukan tumpukan uang tebusan di garasinya dan tulisan tangan yang cocok dengan surat tebusan. Hauptmann membantah; ia mengklaim menyimpan uang untuk teman.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Nomor seri yang bicara.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · VONIS MATI — Februari 1935 — 01:14–01:28

**Narasi VO**

Sidang di Flemington, New Jersey, menjadi ‘trial of the century’ versi 1930-an. Juri memvonis Hauptmann bersalah penculikan & pembunuhan tingkat pertama. Hukuman: mati di kursi listrik.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Pengadilan Flemington.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. BAB · EKSEKUSI — 3 April 1936 — 01:28–01:45

**Narasi VO**

3 April 1936, Bruno Hauptmann dieksekusi di penjara negara bagian New Jersey. Hingga hari ini sejarawan masih memperdebatkan keraguan bukti circumstantial-nya. Tapi secara hukum, kasus Lindbergh ditutup dengan vonis itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/bab-6.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Hauptmann dieksekusi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 08. PUTUSAN —  — 01:45–02:04

**Narasi VO**

Bruno Hauptmann divonis bersalah atas penculikan & pembunuhan bayi Lindbergh (1935). Ia dieksekusi di kursi listrik New Jersey pada 3 April 1936. Perdebatan sejarah soal kekuatan bukti circumstantial-nya berlangsung hingga kini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 09. SESUDAHNYA —  — 02:04–02:23

**Narasi VO**

Kasus ini melahirkan Federal Kidnapping Act 1932 (‘Lindbergh Law’) di AS. Charles Lindbergh kemudian terseret kontroversi politik 1930-an; keluarganya pindah ke Inggris. Hopewell memasang penanda sejarah — rumah di bukit itu tetap bisu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/lindbergh-kidnapping/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Hukum penculikan berubah.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 10. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi penculikan, tebusan & eksekusi Hauptmann. Wikipedia — Profil Hauptmann & sidang Flemington. FBI — Federal Kidnapping Act 1932 — ‘Lindbergh Law’.

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi penculikan, tebusan & eksekusi Hauptmann (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Lindbergh_kidnapping
- **Wikipedia** — Profil Hauptmann & sidang Flemington (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Bruno_Hauptmann
- **FBI** — Federal Kidnapping Act 1932 — ‘Lindbergh Law’ (resmi) · dampak legislatif kasus
  https://www.fbi.gov/
- **BBC News arsip** — Sidang Hauptmann di Flemington (1935) (berita) · trial of the century 1935
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 0 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py lindbergh-kidnapping` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/lindbergh-kidnapping/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±114 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±13 dtk — BAB · KAMAR ITU — Bayi lenyap dari rumahnya.
- ±12 dtk — BAB · TEBUSAN DIBAYAR — Uang diserahkan di kuburan.
- ±12 dtk — BAB · HUTAN ITU — Jasad bayi ditemukan.
- ±15 dtk — BAB · GARASI HAUPTMANN — Nomor seri yang bicara.
- ±12 dtk — BAB · VONIS MATI — Pengadilan Flemington.
- ±13 dtk — BAB · EKSEKUSI — Hauptmann dieksekusi.
- ±14 dtk — VONIS/JAWABAN — Hauptmann divonis mati.
- ±15 dtk — SESUDAHNYA — Hukum penculikan berubah.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

1 Maret 1932, bayi 20 bulan diculik dari kamarnya di Hopewell. / Tebusan US$50.000 dibayar — bayinya tetap tidak pulang.

**BAB · KAMAR ITU — Bayi lenyap dari rumahnya.**

Malam 1 Maret 1932, pengasuh menemukan kamar bayi Lindbergh kosong di lantai dua rumah Hopewell. //
Secarik surat di jendela menuntut tebusan US$50.000. //
Amerika menahan napas: bayi pahlawan penerbangan diculik.

**BAB · TEBUSAN DIBAYAR — Uang diserahkan di kuburan.**

2 April, perantara menyerahkan US$50.000 di kuburan St. / Raymond, Bronx. //
Penerima tebusan — kelak dikaitkan dengan Hauptmann — kabur. //
Keluarga menunggu telepon yang tidak pernah datang.

**BAB · HUTAN ITU — Jasad bayi ditemukan.**

12 Mei 1932, seorang sopir menemukan jasad bayi membusuk di hutan dekat Hopewell. //
Identitas dikonfirmasi: Charles Jr. / — meninggal tak lama setelah diculik. //
Kasus penculikan berubah menjadi pembunuhan.

**BAB · GARASI HAUPTMANN — Nomor seri yang bicara.**

September 1934, Bruno Hauptmann membayar bensin dengan sertifikat emas tebusan. //
Polisi menemukan tumpukan uang tebusan di garasinya dan tulisan tangan yang cocok dengan surat tebusan. //
Hauptmann membantah; ia mengklaim menyimpan uang untuk teman.

**BAB · VONIS MATI — Pengadilan Flemington.**

Sidang di Flemington, New Jersey, menjadi ‘trial of the century’ versi 1930-an. //
Juri memvonis Hauptmann bersalah penculikan & pembunuhan tingkat pertama. //
Hukuman: mati di kursi listrik.

**BAB · EKSEKUSI — Hauptmann dieksekusi.**

3 April 1936, Bruno Hauptmann dieksekusi di penjara negara bagian New Jersey. //
Hingga hari ini sejarawan masih memperdebatkan keraguan bukti circumstantial-nya. //
Tapi secara hukum, kasus Lindbergh ditutup dengan vonis itu.

**VONIS/JAWABAN — Hauptmann divonis mati.**

Bruno Hauptmann divonis bersalah atas penculikan & pembunuhan bayi Lindbergh (1935). //
Ia dieksekusi di kursi listrik New Jersey pada 3 April 1936. //
Perdebatan sejarah soal kekuatan bukti circumstantial-nya berlangsung hingga kini.

**SESUDAHNYA — Hukum penculikan berubah.**

Kasus ini melahirkan Federal Kidnapping Act 1932 (‘Lindbergh Law’) di AS. //
Charles Lindbergh kemudian terseret kontroversi politik 1930-an; keluarganya pindah ke Inggris. //
Hopewell memasang penanda sejarah — rumah di bukit itu tetap bisu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Charles Augustus Lindbergh Jr.
- Bruno Richard Hauptmann
- Charles Lindbergh
- Hopewell, New Jersey
- St. Raymond's Cemetery, Bronx
- Tangga kayu penculikan
- Uang tebusan di garasi
- AS
- US
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
